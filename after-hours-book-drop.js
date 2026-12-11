// Asset: after_hours_book_drop | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (campus_public_fixture) | Rig: hinge_mechanism
// Features: Hollow chute hood + pull-down flap, outward rear service door, returned books, 24-HR lightbox

export const meta = {
  id: 'after_hours_book_drop',
  name: 'After-Hours Book Drop',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'book_return_chute', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['library', 'campus', 'school', 'book_drop', 'return_bin', 'public_fixture', 'street_furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the cushioned return bin behind the rear service door for returned books or bins',
    slot_1: 'Front book-return chute flap tray for inserting a book or tome',
    top_stack: 'Top crown of the book drop roof or signbox for small campus props or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_teal',
      options: ['heritage_teal', 'crimson_brick', 'slate_campus']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.64,
      max: 0.92,
      step: 0.04
    },
    hasTopSignLight: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Heritage Teal Book Drop',
      values: { colorway: 'heritage_teal', accentColor: '', bodyWidth: 0.76, hasTopSignLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Walk-Up Bin',
      values: { colorway: 'slate_campus', accentColor: '', bodyWidth: 0.64, hasTopSignLight: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crimson Drive-Up',
      values: { colorway: 'crimson_brick', accentColor: '', bodyWidth: 0.92, hasTopSignLight: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: '24-HR Night Illuminated',
      values: { colorway: 'heritage_teal', accentColor: '#FF9E2C', bodyWidth: 0.78, hasTopSignLight: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Ivy Drop',
      values: { colorway: 'crimson_brick', accentColor: '#00E5FF', bodyWidth: 0.86, hasTopSignLight: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'library_book_cart',
    'campus_information_kiosk',
    'wooden_reading_carrel',
    'campus_solar_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_teal', 'crimson_brick', 'slate_campus'], 'heritage_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.64, 0.92, 0.76);
  const hasTopSignLight = options.hasTopSignLight !== undefined ? Boolean(options.hasTopSignLight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasTopSignLight, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    heritage_teal: {
      enamel: '#246B73', trim: '#293540', steel: '#C2CDD8', brass: '#D4A24C',
      rubber: '#2A2F36', concrete: '#8A9099', glow: '#FF9E2C',
      bookA: '#C93B4B', bookB: '#2F6FD6', bookC: '#3B8C5A', signBg: '#163D42'
    },
    crimson_brick: {
      enamel: '#96323E', trim: '#2E333B', steel: '#C6D0DA', brass: '#E0B052',
      rubber: '#282C32', concrete: '#8E8B84', glow: '#FFE082',
      bookA: '#246B73', bookB: '#D4A24C', bookC: '#3B5978', signBg: '#5A1D25'
    },
    slate_campus: {
      enamel: '#3B5978', trim: '#232932', steel: '#CFD8E2', brass: '#D4A24C',
      rubber: '#262B31', concrete: '#858B94', glow: '#00E5FF',
      bookA: '#C93B4B', bookB: '#E0A83B', bookC: '#3B8C5A', signBg: '#1F3246'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.095 * S;
  const bodyW = bodyWidth * S;
  const bodyH = 1.04 * S;
  const bodyD = 0.64 * S;
  const plinthW = bodyW + 0.08 * S;
  const plinthD = bodyD + 0.08 * S;
  const bodyCenterY = plinthH + bodyH * 0.5 - 0.008 * S;
  const bodyTopY = plinthH + bodyH - 0.008 * S;
  const frontZ = bodyD * 0.5;
  const backZ = -bodyD * 0.5;
  const recessBorder = 0.062 * S;
  const recessDepth = bodyD * 0.44;
  const roofW = bodyW + 0.09 * S;
  const roofHalfD = bodyD * 0.5 + 0.055 * S;
  const roofFrontH = 0.14 * S;
  const roofBackH = 0.065 * S;
  const roofBaseY = bodyTopY - 0.010 * S;
  const roofTopMidY = roofBaseY + (roofFrontH + roofBackH) * 0.5;
  const hoodW = bodyW * 0.72;
  const hoodH = 0.23 * S;
  const hoodD = 0.20 * S;
  const hoodCenterY = plinthH + bodyH * 0.78;
  const hoodFrontZ = frontZ + hoodD - 0.018 * S;
  const flapW = hoodW - 0.068 * S;
  const flapH = hoodH - 0.066 * S;
  const flapThick = 0.022 * S;
  const plaqueW = bodyW * 0.76;
  const plaqueH = 0.34 * S;
  const plaqueD = 0.020 * S;
  const doorW = bodyW - recessBorder * 2 + 0.024 * S;
  const doorH = bodyH - recessBorder * 2 + 0.024 * S;
  const doorThick = 0.028 * S;
  const signW = bodyW * 0.78;
  const signH = 0.21 * S;
  const signD = 0.105 * S;
  const signBoxY = roofTopMidY + 0.085 * S + signH * 0.5;

  const L = strictLayout({
    S, plinthH, plinthW, plinthD,
    bodyW, bodyH, bodyD, bodyCenterY, bodyTopY, frontZ, backZ,
    recessBorder, recessDepth,
    roofW, roofHalfD, roofFrontH, roofBackH, roofBaseY, roofTopMidY,
    hoodW, hoodH, hoodD, hoodCenterY, hoodFrontZ,
    flapW, flapH, flapThick,
    plaqueW, plaqueH, plaqueD,
    doorW, doorH, doorThick,
    signW, signH, signD, signBoxY
  });

  const matEnamel = makeMat('mat_drop_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.46,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_drop_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.22, hdrMetalness: 0.52
  });
  const matSteel = makeMat('mat_drop_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_drop_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_drop_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matConcrete = makeMat('mat_drop_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matBookA = makeMat('mat_drop_book_a', 'cloth_accent', {
    color: pal.bookA, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBookB = makeMat('mat_drop_book_b', 'cloth_accent', {
    color: pal.bookB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBookC = makeMat('mat_drop_book_c', 'cloth_accent', {
    color: pal.bookC, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matPages = makeMat('mat_drop_pages', 'wood_natural', {
    color: '#F2E7CF', roughness: 0.86, metalness: 0.0
  });
  const matGlow = makeMat('mat_drop_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontSignDecal = makeCanvasDecal('mat_drop_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.enamel;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = pal.enamel;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 58);
    ctx2d.quadraticCurveTo(w * 0.42, 46, w * 0.34, 54);
    ctx2d.lineTo(w * 0.34, 96);
    ctx2d.quadraticCurveTo(w * 0.42, 88, w * 0.5, 100);
    ctx2d.quadraticCurveTo(w * 0.58, 88, w * 0.66, 96);
    ctx2d.lineTo(w * 0.66, 54);
    ctx2d.quadraticCurveTo(w * 0.58, 46, w * 0.5, 58);
    ctx2d.fill();

    ctx2d.fillStyle = '#1E252D';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('BOOK DROP', w * 0.5, 148, w - 84);
    ctx2d.fillStyle = pal.enamel;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('24 HR AFTER-HOURS RETURN', w * 0.5, 196, w - 84);
    ctx2d.fillStyle = '#4B5563';
    ctx2d.font = 'bold 19px sans-serif';
    ctx2d.fillText('PULL HANDLE  •  BOOKS & MEDIA', w * 0.5, 228, w - 90);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.08, transparent: false });

  const matRearStencilDecal = makeCanvasDecal('mat_drop_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B052';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('LIBRARY STAFF ONLY', w * 0.5, h * 0.38, w - 40);
    ctx2d.fillStyle = '#E0B052';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LOCK AFTER COLLECTION', w * 0.5, h * 0.72, w - 40);
  }, { width: 384, height: 128, roughness: 0.44, metalness: 0.12, transparent: false });

  const matLightBoxDecal = makeCanvasDecal('mat_drop_lightbox_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.fillText('24 HR RETURN', w * 0.5, h * 0.38, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OPEN AFTER HOURS', w * 0.5, h * 0.74, w - 56);
  }, {
    width: 512, height: 160, roughness: 0.16, metalness: 0.04, transparent: false,
    emissive: '#FFF6E5', emissiveIntensity: nightMode ? 1.15 : 0.15,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drop_enamel) matByName.mat_drop_enamel.color.set(p.enamel);
    if (matByName.mat_drop_trim) matByName.mat_drop_trim.color.set(p.trim);
    if (matByName.mat_drop_steel) matByName.mat_drop_steel.color.set(p.steel);
    if (matByName.mat_drop_brass) matByName.mat_drop_brass.color.set(p.brass);
    if (matByName.mat_drop_book_a) matByName.mat_drop_book_a.color.set(p.bookA);
    if (matByName.mat_drop_book_b) matByName.mat_drop_book_b.color.set(p.bookB);
    if (matByName.mat_drop_book_c) matByName.mat_drop_book_c.color.set(p.bookC);
    if (matByName.mat_drop_glow) {
      matByName.mat_drop_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drop_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_drop_glow, gHex, 1.45);
    }
    if (matByName.mat_drop_lightbox_decal) {
      setDayEmissive(matByName.mat_drop_lightbox_decal, '#FFF6E5', 0.15);
      setNightEmissive(matByName.mat_drop_lightbox_decal, gHex, 1.15);
    }
  });

  // 1. Weighted concrete curb plinth + corner anchor plates & bolts
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, 2.5, 0.96);
  const plinthMesh = markNamedPart(makeMesh('book_drop_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.028 * S, 0.042 * S, L.bodyD + 0.028 * S, 0.010 * S, 2, 2.5));
  const skirtMesh = makeMesh('book_drop_base_skirt', skirtGeo, matTrim);
  skirtMesh.position.set(0, L.plinthH + 0.014 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.018 * S, 6);
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.plinthW * 0.5 - 0.036 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.036 * S);
      const flange = makeMesh(`anchor_flange_${tag}`, flangeGeo, matSteel);
      flange.position.set(fx, L.plinthH + 0.004 * S, fz);
      const bolt = makeMesh(`anchor_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(fx, L.plinthH + 0.016 * S, fz);
      animGroup.add(flange, bolt);
    }
  }
  boltGeo.dispose();
  flangeGeo.dispose();

  // 2. Main steel cabinet body with true recessed rear (-Z) retrieval bay
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.recessBorder, L.recessDepth, 0.020 * S, { upAxis: '-z' });
  const bodyMesh = markNamedPart(makeMesh('book_drop_cabinet', bodyGeo, matEnamel));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Side protective bumper rails & vertical stiffening ribs (+X / -X)
  const bumperBarGeo = makeRoundedBox(0.026 * S, 0.044 * S, L.bodyD - 0.10 * S, 0.010 * S, 2, 2.4);
  const bumperCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.042 * S, 0.008 * S, 1, 2.6));
  const ventLouverGeo = makeRoundedBox(0.014 * S, 0.014 * S, L.bodyD * 0.42, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideX = sx * (L.bodyW * 0.5 + 0.008 * S);
    const rail = markNamedPart(makeMesh(`side_bumper_rail_${sideTag}`, bumperBarGeo, matRubber));
    rail.position.set(sideX, L.plinthH + L.bodyH * 0.34, 0);
    animGroup.add(rail);
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`side_bumper_cap_${sideTag}_${sz > 0 ? 'f' : 'b'}`, bumperCapGeo, matSteel);
      cap.position.set(sideX - sx * 0.002 * S, L.plinthH + L.bodyH * 0.34, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(cap);
    }
    for (let li = 0; li < 4; li++) {
      const louver = makeMesh(`side_louver_${sideTag}_${li}`, ventLouverGeo, matTrim);
      louver.position.set(sx * (L.bodyW * 0.5 + 0.003 * S), L.plinthH + L.bodyH * 0.68 + li * 0.030 * S, -0.02 * S);
      louver.rotation.z = sx * 0.28;
      animGroup.add(louver);
    }
  }
  bumperBarGeo.dispose();
  bumperCapGeo.dispose();
  ventLouverGeo.dispose();

  // Subtle asymmetric focal accent: side bookmark/receipt pocket on +X side
  const pocketGeo = makeRecessedPanel(0.044 * S, 0.16 * S, 0.12 * S, 0.012 * S, 0.030 * S, 0.006 * S, { upAxis: '+y' });
  const pocketMesh = markNamedPart(makeMesh('side_receipt_pocket', pocketGeo, matTrim));
  pocketMesh.position.set(L.bodyW * 0.5 + 0.016 * S, L.plinthH + L.bodyH * 0.52, 0.14 * S);
  animGroup.add(pocketMesh);
  pocketGeo.dispose();

  const flyerGeo = makeRoundedBox(0.008 * S, 0.11 * S, 0.082 * S, 0.002 * S, 1, 2.6);
  const flyerMesh = makeMesh('side_library_flyer', flyerGeo, matPages);
  flyerMesh.position.set(L.bodyW * 0.5 + 0.018 * S, L.plinthH + L.bodyH * 0.57, 0.14 * S);
  flyerMesh.rotation.z = -0.08;
  animGroup.add(flyerMesh);
  flyerGeo.dispose();

  // 3. Sloped weatherproof rain roof + rolled front drip lip
  const roofPts = [
    [-L.roofHalfD, 0],
    [L.roofHalfD, 0],
    [L.roofHalfD, L.roofFrontH],
    [L.roofHalfD * 0.72, L.roofFrontH + 0.022 * S],
    [-L.roofHalfD, L.roofBackH]
  ];
  const roofGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(roofPts, L.roofW, 0.016 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const roofMesh = markNamedPart(makeMesh('book_drop_roof', roofGeo, matTrim));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const dripLipGeo = makeRoundedBox(L.roofW + 0.014 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.5);
  const dripLip = makeMesh('roof_front_drip_lip', dripLipGeo, matSteel);
  dripLip.position.set(0, L.roofBaseY + 0.008 * S, L.roofHalfD + 0.006 * S);
  animGroup.add(dripLip);
  dripLipGeo.dispose();

  // 4. Front projecting weatherproof book-return chute hood + status indicator LED
  const hoodGeo = makeRecessedPanel(L.hoodW, L.hoodH, L.hoodD, 0.028 * S, L.hoodD * 0.76, 0.012 * S, { upAxis: '+z' });
  const hoodMesh = markNamedPart(makeMesh('chute_hood_housing', hoodGeo, matTrim));
  hoodMesh.position.set(0, L.hoodCenterY, L.frontZ + L.hoodD * 0.5 - 0.018 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const visorPts = [
    [-0.02 * S, 0],
    [L.hoodD + 0.045 * S, 0],
    [L.hoodD + 0.045 * S, 0.022 * S],
    [-0.02 * S, 0.068 * S]
  ];
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorPts, L.hoodW + 0.036 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const visorMesh = markNamedPart(makeMesh('chute_rain_visor', visorGeo, matEnamel));
  visorMesh.position.set(0, L.hoodCenterY + L.hoodH * 0.5 - 0.010 * S, L.frontZ - 0.008 * S);
  animGroup.add(visorMesh);
  visorGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.018 * S, 0.020 * S, 0.014 * S, 10);
  const ledBezel = makeMesh('chute_status_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(L.hoodW * 0.36, L.hoodCenterY + L.hoodH * 0.5 + 0.034 * S, L.frontZ + 0.008 * S);
  const ledLens = makeMesh('chute_status_led', new THREE.SphereGeometry(0.013 * S, 10, 8), matGlow, false);
  ledLens.position.set(L.hoodW * 0.36, L.hoodCenterY + L.hoodH * 0.5 + 0.034 * S, L.frontZ + 0.015 * S);
  animGroup.add(ledBezel, ledLens);
  ledBezelGeo.dispose();

  // Inner angled slide ramp inside the chute throat
  const rampGeo = makeRoundedBox(L.flapW - 0.012 * S, 0.016 * S, L.hoodD * 0.72, 0.004 * S, 1, 2.5);
  const rampMesh = makeMesh('chute_inner_ramp', rampGeo, matSteel);
  rampMesh.position.set(0, L.hoodCenterY - 0.015 * S, L.frontZ + L.hoodD * 0.32);
  rampMesh.rotation.x = 0.28;
  animGroup.add(rampMesh);
  rampGeo.dispose();

  // 5. Articulated front pull-down chute flap (chute_flap_pivot -> chute_flap_offset)
  const chuteFlapPivot = markNamedPart(mountPivotAtLocal(
    'chute_flap_pivot', animGroup,
    [0, L.hoodCenterY - L.hoodH * 0.5 + 0.032 * S, L.hoodFrontZ - 0.024 * S],
    {
      role: 'chute_flap_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 52] },
      defaultOpenRatio: openAmount
    }
  ));
  const chuteFlapOff = makeOffsetGroup(chuteFlapPivot, 'chute_flap_offset', { rot: [openAmount * 0.82, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW, L.flapH, L.flapThick, 0.008 * S, 2, 2.5));
  const flapMesh = markNamedPart(makeMesh('chute_flap_door', flapGeo, matSteel));
  flapMesh.position.set(0, L.flapH * 0.5, 0);
  chuteFlapOff.add(flapMesh);
  flapGeo.dispose();

  const gasketGeo = makeRoundedBox(L.flapW - 0.010 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const gasketMesh = makeMesh('chute_flap_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.flapH - 0.004 * S, -0.008 * S);
  chuteFlapOff.add(gasketMesh);
  gasketGeo.dispose();

  const handleW = L.flapW * 0.56;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleW, 0.022 * S, 0.022 * S, 0.009 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('chute_pull_handle', handleBarGeo, matBrass));
  handleBar.position.set(0, L.flapH * 0.72, 0.038 * S);
  chuteFlapOff.add(handleBar);
  handleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `chute_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * (handleW * 0.42), L.flapH * 0.72, 0.004 * S],
      [sx * (handleW * 0.42), L.flapH * 0.72, 0.038 * S],
      0.010 * S, matBrass, { parent: chuteFlapOff, embed: 0.006 * S }
    );
  }

  // 6. Front library signage plaque + 512px decal mounted cleanly proud of front wall
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.008 * S, 2, 2.6));
  const frontPlaque = markNamedPart(makeMesh('book_drop_front_plaque', plaqueGeo, matBrass));
  mountOnBounds(frontPlaque, bodyMesh, '+z', 0.006 * S, [0, -0.14 * S, 0], animGroup);
  plaqueGeo.dispose();

  mountSurfaceDecal('book_drop_front_decal', frontPlaque, matFrontSignDecal, [L.plaqueW * 0.90, L.plaqueH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cornerRivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rvt = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerRivetGeo, matSteel);
      rvt.position.set(
        sx * (L.plaqueW * 0.5 - 0.018 * S),
        frontPlaque.position.y + sy * (L.plaqueH * 0.5 - 0.018 * S),
        frontPlaque.position.z + L.plaqueD * 0.5 + 0.004 * S
      );
      animGroup.add(rvt);
    }
  }
  cornerRivetGeo.dispose();

  // 7. Interior cushioned bin pad & returned library books (visible inside -Z rear bay)
  const innerPadW = L.bodyW - L.recessBorder * 2 - 0.024 * S;
  const innerPadD = L.recessDepth - 0.036 * S;
  const padGeo = makeRoundedBox(innerPadW, 0.032 * S, innerPadD, 0.008 * S, 1, 2.4);
  const padMesh = markNamedPart(makeMesh('interior_cushion_pad', padGeo, matRubber));
  padMesh.position.set(0, L.plinthH + L.recessBorder + 0.014 * S, L.backZ + L.recessDepth * 0.5 + 0.006 * S);
  animGroup.add(padMesh);
  padGeo.dispose();

  const bookMats = [matBookA, matBookB, matBookC, matBookA];
  const stackBaseY = padMesh.position.y + 0.016 * S;
  let curBookY = stackBaseY;
  for (let bi = 0; bi < 4; bi++) {
    const bw = (0.21 - bi * 0.012) * S;
    const bh = (0.036 + (bi % 2) * 0.006) * S;
    const bd = (0.155 - bi * 0.008) * S;
    const bx = ((bi % 2 === 0 ? -0.05 : 0.04) + (rand() - 0.5) * 0.02) * S;
    const bz = L.backZ + L.recessDepth * 0.52 + (rand() - 0.5) * 0.02 * S;
    const yaw = (rand() - 0.5) * 0.24;

    const bkCover = makeMesh(`returned_book_${bi}`, makeRoundedBox(bw, bh, bd, 0.005 * S, 1, 2.6), bookMats[bi]);
    bkCover.position.set(bx, curBookY + bh * 0.5, bz);
    bkCover.rotation.y = yaw;
    const bkPages = makeMesh(`returned_book_pages_${bi}`, makeRoundedBox(bw - 0.012 * S, bh - 0.010 * S, bd - 0.012 * S, 0.002 * S, 1, 2.8), matPages);
    bkPages.position.set(bx + Math.cos(yaw) * 0.005 * S, curBookY + bh * 0.5, bz - Math.sin(yaw) * 0.005 * S);
    bkPages.rotation.y = yaw;
    animGroup.add(bkCover, bkPages);
    curBookY += bh + 0.002 * S;
  }

  // 8. Outward-swinging rear (-Z) staff service retrieval door (door_r_pivot -> door_r_open_offset)
  // Hinged on -X edge; +Y rotation swings +X door leaf outward toward -Z with zero interior clipping
  const doorRPivot = markNamedPart(mountPivotAtLocal(
    'door_r_pivot', animGroup,
    [-L.doorW * 0.5, L.bodyCenterY, L.backZ - 0.008 * S],
    {
      role: 'rear_service_door',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 105] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorOff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 0.65, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.010 * S, 2, 2.5));
  const doorPanel = markNamedPart(makeMesh('rear_service_door', doorPanelGeo, matEnamel));
  doorPanel.position.set(L.doorW * 0.5, 0, -L.doorThick * 0.5);
  doorOff.add(doorPanel);
  doorPanelGeo.dispose();

  const doorTrimGeo = makeRecessedPanel(L.doorW - 0.09 * S, L.doorH - 0.14 * S, 0.018 * S, 0.024 * S, 0.008 * S, 0.005 * S, { upAxis: '-z' });
  const doorTrim = makeMesh('rear_door_stiffener', doorTrimGeo, matTrim);
  doorTrim.position.set(L.doorW * 0.5, 0, -L.doorThick - 0.003 * S);
  doorOff.add(doorTrim);
  doorTrimGeo.dispose();

  mountSurfaceDecal('rear_door_staff_decal', doorPanel, matRearStencilDecal, [L.doorW * 0.66, 0.11 * S], {
    face: '-z',
    offsetUV: [0, L.doorH * 0.22],
    surfaceOffset: 0.014 * S,
    parent: doorOff
  });

  const lockHubGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.022 * S, 10);
  const lockHub = makeMesh('rear_door_lock_hub', lockHubGeo, matBrass);
  lockHub.rotation.x = Math.PI * 0.5;
  lockHub.position.set(L.doorW - 0.068 * S, 0.02 * S, -L.doorThick - 0.010 * S);
  const lockBar = makeMesh('rear_door_t_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.6)), matSteel);
  lockBar.position.set(L.doorW - 0.068 * S, 0.02 * S, -L.doorThick - 0.024 * S);
  doorOff.add(lockHub, lockBar);
  lockHubGeo.dispose();

  const hingeBarrelGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.082 * S, 10);
  for (const sy of [-1, 1]) {
    const hinge = makeMesh(`rear_door_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeBarrelGeo, matSteel);
    hinge.position.set(0, sy * L.doorH * 0.30, -0.008 * S);
    doorOff.add(hinge);
  }
  hingeBarrelGeo.dispose();

  // 9. Optional overhead 24-HR illuminated library header signbox (structure knob)
  if (hasTopSignLight) {
    for (const sx of [-1, 1]) {
      const postX = sx * L.signW * 0.34;
      makeStrutBetween(
        `signbox_stanchion_${sx > 0 ? 'l' : 'r'}`,
        [postX, L.roofTopMidY - 0.022 * S, 0.02 * S],
        [postX, L.signBoxY - L.signH * 0.5 + 0.016 * S, 0.02 * S],
        0.018 * S, matSteel, { parent: animGroup, embed: 0.010 * S }
      );
      const collar = makeMesh(`signbox_collar_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.020 * S, 10), matTrim);
      collar.position.set(postX, L.roofTopMidY + 0.006 * S, 0.02 * S);
      animGroup.add(collar);
    }

    const signBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.018 * S, 2, 2.5));
    const signBox = markNamedPart(makeMesh('top_24hr_signbox', signBoxGeo, matTrim));
    signBox.position.set(0, L.signBoxY, 0.02 * S);
    animGroup.add(signBox);
    signBoxGeo.dispose();

    const signCapGeo = makeRoundedBox(L.signW + 0.030 * S, 0.024 * S, L.signD + 0.028 * S, 0.008 * S, 2, 2.5);
    const signCap = makeMesh('top_signbox_cap', signCapGeo, matEnamel);
    signCap.position.set(0, L.signBoxY + L.signH * 0.5 + 0.004 * S, 0.02 * S);
    animGroup.add(signCap);
    signCapGeo.dispose();

    mountSurfaceDecal('top_sign_decal_front', signBox, matLightBoxDecal, [L.signW * 0.88, L.signH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('top_sign_decal_back', signBox, matLightBoxDecal, [L.signW * 0.88, L.signH * 0.76], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.24 * S, L.backZ + L.recessDepth * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_1', chuteFlapOff, [0, L.flapH * 0.5, 0.022 * S], [0, 0, 0], {
    accepts: ['tome', 'pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasTopSignLight ? L.signBoxY + L.signH * 0.5 + 0.016 * S : L.roofTopMidY + 0.012 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_book_drop_main',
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