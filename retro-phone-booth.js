// Asset: retro_phone_booth | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Classic stylized street phone booth with hollow glazed cabin, articulated front door, interior payphone, and night signage.

export const meta = {
  id: 'retro_phone_booth',
  name: 'Classic Street Phone Booth',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['retro', 'phone_booth', 'telephone', 'street', 'urban', 'kiosk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cabin floor center for characters, packages, or ambient VFX',
    slot_1: 'Interior payphone shelf surface for small props or pickups',
    top_stack: 'Crown apex on roof for birds, rooftop props, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'british_crimson',
      options: ['british_crimson', 'vintage_teal', 'midnight_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.38,
      min: 2.05,
      max: 2.65,
      step: 0.05
    },
    hasDomeRoof: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    doorOpen: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson Kiosk',
      values: { colorway: 'british_crimson', accentColor: '', boothHeight: 2.38, hasDomeRoof: true, doorOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Booth',
      values: { colorway: 'vintage_teal', accentColor: '', boothHeight: 2.05, hasDomeRoof: false, doorOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Heritage Booth',
      values: { colorway: 'british_crimson', accentColor: '', boothHeight: 2.65, hasDomeRoof: true, doorOpen: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Midnight Illuminated Booth',
      values: { colorway: 'midnight_brass', accentColor: '#FF9E2C', boothHeight: 2.40, hasDomeRoof: true, doorOpen: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Flat-Top Booth',
      values: { colorway: 'vintage_teal', accentColor: '#00E5FF', boothHeight: 2.30, hasDomeRoof: false, doorOpen: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_parking_meter',
    'street_post_box',
    'retro_payphone_wall',
    'vintage_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['british_crimson', 'vintage_teal', 'midnight_brass'], 'british_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothHeight = clamp(options.boothHeight, 2.05, 2.65, 2.38);
  const hasDomeRoof = options.hasDomeRoof !== undefined ? Boolean(options.hasDomeRoof) : true;
  const doorOpen = clamp(options.doorOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boothHeight, hasDomeRoof, doorOpen, nightMode, scale: scaleVal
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
    british_crimson: {
      body: '#C93B4B', trim: '#2E333B', interior: '#F2E7D3', plinth: '#636B78',
      brass: '#D4A24C', phone: '#262B33', glass: '#8FD3F4', glow: '#FF9E2C', book: '#2F6FD6'
    },
    vintage_teal: {
      body: '#2E8B8B', trim: '#2A343D', interior: '#F5EFE2', plinth: '#6B727E',
      brass: '#D9B25F', phone: '#242A30', glass: '#9CE0F2', glow: '#FFF0C2', book: '#C93B4B'
    },
    midnight_brass: {
      body: '#283B5B', trim: '#1F2630', interior: '#EAE3D2', plinth: '#525964',
      brass: '#E2B454', phone: '#1E232A', glass: '#84C5E8', glow: '#FF9E2C', book: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.british_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boothW = 0.94 * S;
  const boothD = 0.94 * S;
  const halfW = boothW * 0.5;
  const halfD = boothD * 0.5;
  const plinthH = 0.085 * S;
  const roofCapH = (hasDomeRoof ? 0.28 : 0.16) * S;
  const bodyH = Math.max(1.65 * S, boothHeight * S - plinthH - roofCapH);
  const pillarW = 0.088 * S;
  const wallThick = 0.044 * S;
  const kickH = 0.44 * S;
  const transomH = 0.19 * S;
  const corniceY = plinthH + bodyH;
  const kickTopY = plinthH + kickH;
  const transomBotY = corniceY - transomH;
  const glassH = transomBotY - kickTopY;
  const innerSpan = boothW - pillarW * 2;
  const doorW = innerSpan - 0.014 * S;
  const doorH = transomBotY - plinthH - 0.016 * S;
  const doorThick = 0.040 * S;
  const doorHingeX = -halfW + pillarW + 0.007 * S;
  const doorHingeZ = halfD - pillarW * 0.36;
  const shelfY = plinthH + 0.90 * S;
  const phoneY = plinthH + 1.32 * S;
  const roofTopY = corniceY + roofCapH;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, boothW, boothD, halfW, halfD, plinthH, roofCapH, bodyH, pillarW, wallThick,
    kickH, transomH, corniceY, kickTopY, transomBotY, glassH, innerSpan,
    doorW, doorH, doorThick, doorHingeX, doorHingeZ, shelfY, phoneY, roofTopY, smoothVal
  });

  const matPlinth = makeMat('mat_booth_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matBody = makeMat('mat_booth_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.14, hdrMetalness: 0.24, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_booth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.22, hdrMetalness: 0.35
  });
  const matInterior = makeMat('mat_booth_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.72, metalness: 0.02
  });
  const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPhone = makeMat('mat_booth_phone', 'metal_hardware', {
    color: pal.phone, roughness: 0.30, metalness: 0.44, hdrMetalness: 0.76
  });
  const matBook = makeMat('mat_booth_book', 'cloth_accent', {
    color: pal.book, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLight = makeMat('mat_booth_light', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.18, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_booth_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A2F38';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TELEPHONE', w * 0.5, h * 0.52, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.04, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_phone_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#F7F1E3';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.32 + i * 0.48;
      const hx = cx + Math.cos(ang) * (rOuter * 0.68);
      const hy = cy + Math.sin(ang) * (rOuter * 0.68);
      ctx2d.fillStyle = '#252A32';
      ctx2d.beginPath();
      ctx2d.arc(hx, hy, w * 0.075, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.30, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1F242B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CALL', cx, cy, rOuter * 0.52);
  }, { width: 256, height: 256, roughness: 0.24, metalness: 0.12, clipCircle: true });

  const matNoticeDecal = makeCanvasDecal('mat_booth_notice_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8F2E4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(20, 20, w - 40, 52);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUBLIC CALL', w * 0.5, 46, w - 56);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LOCAL & EMERGENCY', w * 0.5, 114, w - 48);
    ctx2d.fillText('DIAL 999 / 911', w * 0.5, 162, w - 48);
    ctx2d.fillText('INSERT COINS', w * 0.5, 210, w - 48);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.british_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.plinth);
    if (matByName.mat_booth_body) matByName.mat_booth_body.color.set(p.body);
    if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
    if (matByName.mat_booth_interior) matByName.mat_booth_interior.color.set(p.interior);
    if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
    if (matByName.mat_booth_phone) matByName.mat_booth_phone.color.set(p.phone);
    if (matByName.mat_booth_book) matByName.mat_booth_book.color.set(p.book);
    if (matByName.mat_booth_glass) matByName.mat_booth_glass.color.set(p.glass);
    if (matByName.mat_booth_light) {
      setDayEmissive(matByName.mat_booth_light, gHex, 0.16);
      setNightEmissive(matByName.mat_booth_light, gHex, 1.45);
    }
    if (matByName.mat_booth_sign_decal) {
      setDayEmissive(matByName.mat_booth_sign_decal, gHex, 0.08);
      setNightEmissive(matByName.mat_booth_sign_decal, gHex, 0.95);
    }
  });

  // --- Primary Base Plinth & Floor Deck ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.12 * S, L.plinthH, L.boothD + 0.12 * S, 0.016 * S, 2, L.smoothVal));
  const plinthMesh = markNamedPart(makeMesh('booth_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const floorDeckGeo = makeRoundedBox(L.boothW - 0.04 * S, 0.022 * S, L.boothD - 0.04 * S, 0.008 * S, 1, 2.4);
  const floorDeck = makeMesh('booth_floor_deck', floorDeckGeo, matTrim);
  floorDeck.position.set(0, L.plinthH + 0.006 * S, 0);
  animGroup.add(floorDeck);
  floorDeckGeo.dispose();

  // --- 4 Corner Structural Pillars ---
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.bodyH + 0.024 * S, L.pillarW, 0.018 * S, 2, L.smoothVal));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.022 * S, 0.056 * S, L.pillarW + 0.022 * S, 0.010 * S, 1, 2.4));
  const cornerCoords = [
    ['fl', -1, 1], ['fr', 1, 1], ['bl', -1, -1], ['br', 1, -1]
  ];
  for (const [tag, sx, sz] of cornerCoords) {
    const px = sx * (L.halfW - L.pillarW * 0.5);
    const pz = sz * (L.halfD - L.pillarW * 0.5);
    const pillar = markNamedPart(makeMesh(`booth_pillar_${tag}`, pillarGeo, matBody));
    pillar.position.set(px, L.plinthH + L.bodyH * 0.5, pz);
    animGroup.add(pillar);

    const footCollar = makeMesh(`booth_pillar_collar_${tag}`, collarGeo, matTrim);
    footCollar.position.set(px, L.plinthH + 0.028 * S, pz);
    animGroup.add(footCollar);
  }
  pillarGeo.dispose();
  collarGeo.dispose();

  // --- Back Wall (Exterior Relief + Interior Backing) ---
  const backWallGeo = makeRoundedBox(L.innerSpan + 0.016 * S, L.bodyH - 0.012 * S, L.wallThick, 0.010 * S, 1, 2.4);
  const backWall = markNamedPart(makeMesh('booth_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.plinthH + L.bodyH * 0.5, -L.halfD + L.pillarW * 0.5);
  animGroup.add(backWall);
  backWallGeo.dispose();

  const innerBackGeo = makeRoundedBox(L.innerSpan - 0.02 * S, L.bodyH - 0.08 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const innerBack = makeMesh('booth_inner_liner', innerBackGeo, matInterior);
  innerBack.position.set(0, L.plinthH + L.bodyH * 0.5, -L.halfD + L.pillarW * 0.5 + L.wallThick * 0.5 + 0.006 * S);
  animGroup.add(innerBack);
  innerBackGeo.dispose();

  // Back-3/4 exterior molded cast-iron ribs & service junction box
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan - 0.04 * S, 0.042 * S, 0.024 * S, 0.007 * S, 1, 2.4));
  for (const [ri, ryFrac] of [[1, 0.24], [2, 0.56], [3, 0.84]]) {
    const rib = makeMesh(`booth_rear_rib_${ri}`, rearRibGeo, matBody);
    rib.position.set(0, L.plinthH + L.bodyH * ryFrac, -L.halfD + L.pillarW * 0.5 - L.wallThick * 0.5 - 0.008 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.26 * S, 0.048 * S, 0.010 * S, 1, 2.5));
  const junctionBox = makeMesh('booth_rear_junction_box', junctionGeo, matTrim);
  junctionBox.position.set(-0.14 * S, L.plinthH + 0.42 * S, -L.halfD + L.pillarW * 0.5 - L.wallThick * 0.5 - 0.020 * S);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  const conduitGeo = makeTaperedTube([
    [-0.14 * S, L.plinthH + 0.02 * S, -L.halfD + L.pillarW * 0.5 - L.wallThick * 0.5 - 0.022 * S],
    [-0.14 * S, L.plinthH + 0.30 * S, -L.halfD + L.pillarW * 0.5 - L.wallThick * 0.5 - 0.022 * S]
  ], 0.014 * S, 6, 8);
  animGroup.add(makeMesh('booth_rear_conduit', conduitGeo, matBrass));
  conduitGeo.dispose();

  // --- Left & Right Glazed Side Walls ---
  const sideKickGeo = makeRoundedBox(L.wallThick, L.kickH, L.innerSpan + 0.016 * S, 0.010 * S, 1, 2.4);
  const sideSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.024 * S, 0.036 * S, L.innerSpan + 0.012 * S, 0.008 * S, 1, 2.4));
  const sideGlassGeo = makeRoundedBox(0.012 * S, L.glassH - 0.02 * S, L.innerSpan - 0.02 * S, 0.003 * S, 1, 2.0);
  const sideMullionVGeo = makeRoundedBox(0.024 * S, L.glassH - 0.01 * S, 0.022 * S, 0.005 * S, 1, 2.2);
  const sideMullionHGeo = makeRoundedBox(0.030 * S, 0.022 * S, L.innerSpan - 0.01 * S, 0.005 * S, 1, 2.2);
  const transomBoxGeo = makeRoundedBox(L.wallThick + 0.014 * S, L.transomH, L.innerSpan + 0.012 * S, 0.009 * S, 1, 2.4);

  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const wx = sx * (L.halfW - L.pillarW * 0.5);
    const kick = markNamedPart(makeMesh(`booth_side_kick_${tag}`, sideKickGeo, matBody));
    kick.position.set(wx, L.plinthH + L.kickH * 0.5, 0);
    animGroup.add(kick);

    const sill = makeMesh(`booth_side_sill_${tag}`, sideSillGeo, matBody);
    sill.position.set(wx, L.kickTopY, 0);
    animGroup.add(sill);

    const glass = makeMesh(`booth_side_glass_${tag}`, sideGlassGeo, matGlass, false);
    glass.position.set(wx, L.kickTopY + L.glassH * 0.5, 0);
    animGroup.add(glass);

    for (const [vi, vz] of [[1, -L.innerSpan * 0.18], [2, L.innerSpan * 0.18]]) {
      const mv = makeMesh(`booth_side_mullion_v_${tag}_${vi}`, sideMullionVGeo, matBody);
      mv.position.set(wx, L.kickTopY + L.glassH * 0.5, vz);
      animGroup.add(mv);
    }
    for (const [hi, frac] of [[1, 0.25], [2, 0.50], [3, 0.75]]) {
      const mh = makeMesh(`booth_side_mullion_h_${tag}_${hi}`, sideMullionHGeo, matBody);
      mh.position.set(wx, L.kickTopY + L.glassH * frac, 0);
      animGroup.add(mh);
    }

    const transom = makeMesh(`booth_transom_${tag}`, transomBoxGeo, matBody);
    transom.position.set(wx, L.transomBotY + L.transomH * 0.5, 0);
    animGroup.add(transom);

    mountSurfaceDecal(`booth_sign_${tag}`, transom, matSignDecal, [L.innerSpan * 0.84, L.transomH * 0.68], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  sideKickGeo.dispose(); sideSillGeo.dispose(); sideGlassGeo.dispose();
  sideMullionVGeo.dispose(); sideMullionHGeo.dispose(); transomBoxGeo.dispose();

  // Front & Back Header Transoms
  const fbTransomGeo = makeRoundedBox(L.innerSpan + 0.012 * S, L.transomH, L.wallThick + 0.014 * S, 0.009 * S, 1, 2.4);
  const frontTransom = markNamedPart(makeMesh('booth_transom_front', fbTransomGeo, matBody));
  frontTransom.position.set(0, L.transomBotY + L.transomH * 0.5, L.halfD - L.pillarW * 0.5);
  animGroup.add(frontTransom);
  mountSurfaceDecal('booth_sign_front', frontTransom, matSignDecal, [L.innerSpan * 0.84, L.transomH * 0.68], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const backTransom = makeMesh('booth_transom_back', fbTransomGeo, matBody);
  backTransom.position.set(0, L.transomBotY + L.transomH * 0.5, -L.halfD + L.pillarW * 0.5);
  animGroup.add(backTransom);
  mountSurfaceDecal('booth_sign_back', backTransom, matSignDecal, [L.innerSpan * 0.84, L.transomH * 0.68], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  fbTransomGeo.dispose();

  // --- Roof Cornice & Structural Crown (hasDomeRoof knob) ---
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.085 * S, 0.072 * S, L.boothD + 0.085 * S, 0.016 * S, 2, L.smoothVal));
  const cornice = markNamedPart(makeMesh('booth_roof_cornice', corniceGeo, matBody));
  cornice.position.set(0, L.corniceY + 0.032 * S, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  if (hasDomeRoof) {
    const domeGeo = makeVaultedChestBox(
      L.boothW - 0.03 * S, L.boothW * 0.88, 0.06 * S,
      L.boothD - 0.03 * S, L.boothD * 0.88, L.roofCapH - 0.11 * S,
      { hollow: false }
    );
    const domeMesh = markNamedPart(makeMesh('booth_roof_dome', domeGeo, matBody));
    domeMesh.position.set(0, L.corniceY + 0.075 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const finialProfile = [
      [0, 0], [0.068 * S, 0], [0.056 * S, 0.022 * S],
      [0.030 * S, 0.042 * S], [0.042 * S, 0.064 * S],
      [0.016 * S, 0.095 * S], [0, 0.105 * S]
    ];
    const finialGeo = makeLatheProfile(finialProfile, 14);
    const finial = markNamedPart(makeMesh('booth_roof_finial', finialGeo, matBrass));
    finial.position.set(0, L.roofTopY - 0.092 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const ventGeo = makeRoundedBox(0.28 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.2);
    for (const [vi, vx, vz, ry] of [[1, 0, L.halfD * 0.86, 0], [2, 0, -L.halfD * 0.86, 0], [3, L.halfW * 0.86, 0, Math.PI / 2], [4, -L.halfW * 0.86, 0, Math.PI / 2]]) {
      const vent = makeMesh(`booth_crown_vent_${vi}`, ventGeo, matTrim);
      vent.position.set(vx, L.corniceY + 0.115 * S, vz);
      vent.rotation.y = ry;
      animGroup.add(vent);
    }
    ventGeo.dispose();
  } else {
    const flatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.06 * S, 0.065 * S, L.boothD - 0.06 * S, 0.014 * S, 2, L.smoothVal));
    const flatCap = markNamedPart(makeMesh('booth_roof_flat_cap', flatCapGeo, matTrim));
    flatCap.position.set(0, L.corniceY + 0.088 * S, 0);
    animGroup.add(flatCap);
    flatCapGeo.dispose();

    const beaconGeo = makeRoundedBox(0.36 * S, 0.062 * S, 0.24 * S, 0.014 * S, 2, 2.2);
    const beacon = markNamedPart(makeMesh('booth_roof_beacon', beaconGeo, matLight, false));
    beacon.position.set(0, L.corniceY + 0.138 * S, 0);
    animGroup.add(beacon);
    beaconGeo.dispose();

    // Asymmetric corner antenna mast for hero silhouette
    const mastGeo = makeTaperedTube([
      [L.halfW - 0.14 * S, L.corniceY + 0.09 * S, -L.halfD + 0.14 * S],
      [L.halfW - 0.14 * S, L.corniceY + 0.34 * S, -L.halfD + 0.14 * S]
    ], [0.014 * S, 0.006 * S], 6, 8);
    animGroup.add(makeMesh('booth_roof_antenna', mastGeo, matBrass));
    mastGeo.dispose();
  }

  // --- Interior Ceiling Lantern ---
  const lanternBaseGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.095 * S, 0.025 * S], [0, 0.025 * S]], 14);
  const lanternBase = makeMesh('booth_lantern_base', lanternBaseGeo, matTrim);
  lanternBase.position.set(0, L.corniceY - 0.025 * S, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternBulbGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0.014 * S], [0.072 * S, 0.048 * S], [0.066 * S, 0.078 * S], [0, 0.084 * S]
  ], 14);
  const lanternBulb = markNamedPart(makeMesh('booth_ceiling_lantern', lanternBulbGeo, matLight, false));
  lanternBulb.position.set(0, L.corniceY - 0.105 * S, 0);
  animGroup.add(lanternBulb);
  lanternBulbGeo.dispose();

  // --- Interior Shelf, Telephone Directory & Wall Payphone ---
  const backInnerZ = -L.halfD + L.pillarW * 0.5 + L.wallThick * 0.5 + 0.016 * S;
  const shelfD = 0.24 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerSpan - 0.03 * S, 0.034 * S, shelfD, 0.009 * S, 1, 2.4));
  const shelfMesh = markNamedPart(makeMesh('booth_interior_shelf', shelfGeo, matTrim));
  shelfMesh.position.set(0, L.shelfY, backInnerZ + shelfD * 0.5 - 0.008 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const bookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.046 * S, 0.17 * S, 0.007 * S, 1, 2.3));
  const bookMesh = markNamedPart(makeMesh('booth_phone_directory', bookGeo, matBook));
  bookMesh.position.set(-0.18 * S, L.shelfY + 0.036 * S, backInnerZ + shelfD * 0.52);
  bookMesh.rotation.y = (rand() - 0.5) * 0.14;
  animGroup.add(bookMesh);
  bookGeo.dispose();

  const phoneW = 0.25 * S;
  const phoneH = 0.38 * S;
  const phoneD = 0.13 * S;
  const phoneGeo = makeRecessedPanel(phoneW, phoneH, phoneD, 0.024 * S, 0.018 * S, 0.012 * S, { upAxis: '+z' });
  const phoneChassis = markNamedPart(makeMesh('booth_payphone_unit', phoneGeo, matPhone));
  phoneChassis.position.set(0.03 * S, L.phoneY, backInnerZ + phoneD * 0.5 - 0.012 * S);
  animGroup.add(phoneChassis);
  phoneGeo.dispose();

  // Circular rotary dial on payphone front
  const rDial = 0.056 * S;
  const dialGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial * 0.94, 0.018 * S], [0, 0.018 * S]], 16);
  const dialMesh = makeMesh('booth_payphone_dial', dialGeo, matBrass);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(0.03 * S, L.phoneY + 0.025 * S, backInnerZ + phoneD - 0.024 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  mountSurfaceDecal('booth_dial_face', dialMesh, matDialDecal, [rDial * 1.72, rDial * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Coin slot bezel & return cup
  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, 0.018 * S, 0.005 * S, 1, 2.3));
  const coinPlate = makeMesh('booth_coin_slot_plate', coinPlateGeo, matBrass);
  coinPlate.position.set(0.03 * S, L.phoneY + 0.128 * S, backInnerZ + phoneD - 0.022 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const coinCupGeo = makeRoundedBox(0.078 * S, 0.056 * S, 0.024 * S, 0.008 * S, 1, 2.3);
  const coinCup = makeMesh('booth_coin_return_cup', coinCupGeo, matBrass);
  coinCup.position.set(0.03 * S, L.phoneY - 0.112 * S, backInnerZ + phoneD - 0.020 * S);
  animGroup.add(coinCup);
  coinCupGeo.dispose();

  // Handset & coiled cord on left side of payphone
  const hx = 0.03 * S - phoneW * 0.5 - 0.034 * S;
  const hz = backInnerZ + phoneD * 0.62;
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.2));
  const cradle = makeMesh('booth_handset_cradle', cradleGeo, matBrass);
  cradle.position.set(hx + 0.022 * S, L.phoneY + 0.088 * S, hz);
  animGroup.add(cradle);
  cradleGeo.dispose();

  const handsetHandleGeo = makeTaperedTube([
    [hx, L.phoneY + 0.115 * S, hz + 0.012 * S],
    [hx - 0.014 * S, L.phoneY + 0.015 * S, hz + 0.022 * S],
    [hx, L.phoneY - 0.095 * S, hz + 0.012 * S]
  ], [0.017 * S, 0.014 * S, 0.017 * S], 10, 10);
  const handsetMesh = markNamedPart(makeMesh('booth_phone_handset', handsetHandleGeo, matPhone));
  animGroup.add(handsetMesh);
  handsetHandleGeo.dispose();

  const cupGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.018 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 12);
  for (const [ci, cy] of [[1, L.phoneY + 0.115 * S], [2, L.phoneY - 0.095 * S]]) {
    const cup = makeMesh(`booth_handset_cup_${ci}`, cupGeo, matPhone);
    cup.rotation.z = -Math.PI * 0.5;
    cup.position.set(hx + 0.006 * S, cy, hz + 0.014 * S);
    animGroup.add(cup);
  }
  cupGeo.dispose();

  const rCord = 0.008 * S;
  const cordGeo = makeTaperedTube([
    [hx, L.phoneY - 0.105 * S, hz + 0.010 * S],
    [hx - 0.025 * S, L.phoneY - 0.22 * S, hz + 0.024 * S],
    [0.03 * S - phoneW * 0.35, L.phoneY - 0.24 * S, hz + 0.010 * S],
    [0.03 * S - phoneW * 0.28, L.phoneY - 0.17 * S, backInnerZ + phoneD * 0.55]
  ], rCord, 12, 8);
  animGroup.add(makeMesh('booth_phone_cord', cordGeo, matTrim));
  cordGeo.dispose();

  // Interior instruction notice plaque on back liner
  const noticePlateGeo = makeRoundedBox(0.20 * S, 0.22 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const noticePlate = makeMesh('booth_notice_plate', noticePlateGeo, matTrim);
  noticePlate.position.set(0.24 * S, L.phoneY + 0.04 * S, backInnerZ + 0.006 * S);
  animGroup.add(noticePlate);
  noticePlateGeo.dispose();
  mountSurfaceDecal('booth_notice_decal', noticePlate, matNoticeDecal, [0.18 * S, 0.20 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // --- Articulated Front Door (Zeroed Rest Pose Hinge) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.plinthH + 0.008 * S, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: doorOpen
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -doorOpen * 1.48, 0] });

  const stileW = 0.068 * S;
  const doorKickH = L.kickH - 0.012 * S;
  const doorTopRailH = 0.068 * S;
  const doorGlassW = L.doorW - stileW * 2;
  const doorGlassH = L.doorH - doorKickH - doorTopRailH;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.010 * S, 1, 2.4));
  const stileL = markNamedPart(makeMesh('door_stile_l', stileGeo, matBody));
  stileL.position.set(stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(stileL);

  const stileR = makeMesh('door_stile_r', stileGeo, matBody);
  stileR.position.set(L.doorW - stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(stileR);
  stileGeo.dispose();

  const doorKickGeo = makeRoundedBox(doorGlassW + 0.016 * S, doorKickH, L.doorThick - 0.006 * S, 0.008 * S, 1, 2.4);
  const doorKick = markNamedPart(makeMesh('door_kick_panel', doorKickGeo, matBody));
  doorKick.position.set(L.doorW * 0.5, doorKickH * 0.5, 0);
  doorOffset.add(doorKick);
  doorKickGeo.dispose();

  const kickPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorGlassW - 0.04 * S, 0.14 * S, 0.010 * S, 0.003 * S, 1, 2.2));
  const kickPlate = makeMesh('door_brass_kickplate', kickPlateGeo, matBrass);
  kickPlate.position.set(L.doorW * 0.5, 0.095 * S, L.doorThick * 0.5 + 0.004 * S);
  doorOffset.add(kickPlate);
  kickPlateGeo.dispose();

  const doorTopRailGeo = makeRoundedBox(doorGlassW + 0.016 * S, doorTopRailH, L.doorThick - 0.006 * S, 0.008 * S, 1, 2.4);
  const doorTopRail = makeMesh('door_top_rail', doorTopRailGeo, matBody);
  doorTopRail.position.set(L.doorW * 0.5, L.doorH - doorTopRailH * 0.5, 0);
  doorOffset.add(doorTopRail);
  doorTopRailGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorGlassW - 0.008 * S, doorGlassH - 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.0);
  const doorGlass = makeMesh('door_glass_pane', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorW * 0.5, doorKickH + doorGlassH * 0.5, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorMullVGeo = makeRoundedBox(0.022 * S, doorGlassH - 0.006 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  const doorMullHGeo = makeRoundedBox(doorGlassW - 0.006 * S, 0.022 * S, 0.028 * S, 0.004 * S, 1, 2.2);
  for (const [vi, vx] of [[1, L.doorW * 0.35], [2, L.doorW * 0.65]]) {
    const mv = makeMesh(`door_mullion_v_${vi}`, doorMullVGeo, matBody);
    mv.position.set(vx, doorKickH + doorGlassH * 0.5, 0);
    doorOffset.add(mv);
  }
  for (const [hi, frac] of [[1, 0.25], [2, 0.50], [3, 0.75]]) {
    const mh = makeMesh(`door_mullion_h_${hi}`, doorMullHGeo, matBody);
    mh.position.set(L.doorW * 0.5, doorKickH + doorGlassH * frac, 0);
    doorOffset.add(mh);
  }
  doorMullVGeo.dispose();
  doorMullHGeo.dispose();

  // Door Brass Pull Handle & Hinge Knuckles
  const handleGeo = makeTaperedTube([
    [L.doorW - stileW * 0.52, L.doorH * 0.44, L.doorThick * 0.5 - 0.006 * S],
    [L.doorW - stileW * 0.52, L.doorH * 0.45, L.doorThick * 0.5 + 0.042 * S],
    [L.doorW - stileW * 0.52, L.doorH * 0.58, L.doorThick * 0.5 + 0.042 * S],
    [L.doorW - stileW * 0.52, L.doorH * 0.59, L.doorThick * 0.5 - 0.006 * S]
  ], 0.013 * S, 12, 8);
  doorOffset.add(markNamedPart(makeMesh('door_pull_handle', handleGeo, matBrass)));
  handleGeo.dispose();

  const rHinge = 0.014 * S;
  const hingeKnuckleGeo = makeLatheProfile([[0, 0], [rHinge, 0], [rHinge, 0.072 * S], [0, 0.072 * S]], 10);
  for (const [ki, ky] of [[1, L.doorH * 0.22], [2, L.doorH * 0.78]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${ki}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(0, ky - 0.036 * S, L.doorThick * 0.35);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // --- Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.16 * S, L.shelfY + 0.018 * S, backInnerZ + shelfD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_phone_booth',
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