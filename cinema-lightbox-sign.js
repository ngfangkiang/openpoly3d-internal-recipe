// Asset: cinema_lightbox_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding Art-Deco cinema marquee lightbox sign with recessed backlit letterboard,
// chase-bulb perimeter, optional crown topper, rear service hatch, and day/night glow.

export const meta = {
  id: 'cinema_lightbox_sign',
  name: 'Cinema Lightbox Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'night_glow', 'customizable_colorway'],
  sceneTags: ['cinema', 'lightbox', 'marquee', 'sign', 'retro', 'theater', 'billboard', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown crest mount for seasonal banners, spotlight rigs, or status beacons',
    slot_1: 'Left flank bracket mount for directional mini-signs or hanging flyers',
    slot_2: 'Right flank bracket mount for directional mini-signs or hanging flyers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'art_deco_teal', 'noir_midnight']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
      step: 0.05
    },
    bulbRows: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCrownMarquee: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Crimson Marquee',
      values: { colorway: 'classic_crimson', accentColor: '', signWidth: 1.55, bulbRows: 2, hasCrownMarquee: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Noir Lightbox',
      values: { colorway: 'noir_midnight', accentColor: '', signWidth: 1.15, bulbRows: 1, hasCrownMarquee: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Art-Deco Premiere',
      values: { colorway: 'art_deco_teal', accentColor: '#FF9E2C', signWidth: 2.00, bulbRows: 3, hasCrownMarquee: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Opening Night Glow',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', signWidth: 1.65, bulbRows: 2, hasCrownMarquee: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Flat-Top Showcase',
      values: { colorway: 'art_deco_teal', accentColor: '#00E5FF', signWidth: 1.80, bulbRows: 2, hasCrownMarquee: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cinema_ticket_booth',
    'velvet_rope_stanchion',
    'retro_poster_frame',
    'street_marquee_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'art_deco_teal', 'noir_midnight'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.15, 2.05, 1.55);
  const bulbRows = clampInt(options.bulbRows, 1, 3, 2);
  const hasCrownMarquee = options.hasCrownMarquee !== undefined ? Boolean(options.hasCrownMarquee) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, bulbRows, hasCrownMarquee, nightMode, scale: scaleVal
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
    classic_crimson: {
      primary: '#B82E3A',
      trim: '#2E343E',
      brass: '#D4A24C',
      stone: '#6F7682',
      panel: '#FFF5DE',
      accent: '#FF9E2C'
    },
    art_deco_teal: {
      primary: '#226E73',
      trim: '#263038',
      brass: '#E2B454',
      stone: '#7A8088',
      panel: '#F7F3E6',
      accent: '#00E5FF'
    },
    noir_midnight: {
      primary: '#2D3548',
      trim: '#1E222B',
      brass: '#C2CAD6',
      stone: '#5A606B',
      panel: '#F2F4F8',
      accent: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const bulbHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const signW = signWidth * S;
  const signH = 1.08 * S;
  const boxD = 0.34 * S;
  const frameBorder = 0.11 * S;
  const recessDepth = 0.072 * S;
  const plinthW = signW * 0.92;
  const plinthH = 0.22 * S;
  const plinthD = 0.68 * S;
  const collarH = 0.06 * S;
  const postW = 0.125 * S;
  const postD = 0.145 * S;
  const postH = 1.24 * S;
  const postX = signW * 0.36;
  const boxBotY = plinthH + collarH + postH - 0.04 * S;
  const boxCenterY = boxBotY + signH * 0.5;
  const hoodH = 0.065 * S;
  const hoodTopY = boxBotY + signH + hoodH;
  const crownH = 0.42 * S;
  const rBulb = 0.024 * S;
  const rSocket = 0.028 * S;
  const rRivet = 0.013 * S;
  const rConduit = 0.018 * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, signW, signH, boxD, frameBorder, recessDepth,
    plinthW, plinthH, plinthD, collarH, postW, postD, postH, postX,
    boxBotY, boxCenterY, hoodH, hoodTopY, crownH,
    rBulb, rSocket, rRivet, rConduit, smooth
  });

  const matPrimary = makeMat('mat_sign_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.08, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matPanel = makeMat('mat_sign_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.50, metalness: 0.02
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matBulb = makeMat('mat_sign_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.12,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.25,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matDecalFront = makeCanvasDecal('mat_cinema_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E2';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#B82E3A';
    ctx2d.fillRect(22, 22, w - 44, 48);
    ctx2d.fillStyle = '#FFF6E2';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOW SHOWING', w * 0.5, 47, w - 80);

    const trackYs = [96, 146, 196, 236];
    ctx2d.strokeStyle = 'rgba(60, 52, 42, 0.28)';
    ctx2d.lineWidth = 3;
    for (const ty of trackYs) {
      ctx2d.beginPath();
      ctx2d.moveTo(28, ty);
      ctx2d.lineTo(w - 28, ty);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1E222B';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('MIDNIGHT EXPRESS', w * 0.5, 122, w - 72);
    ctx2d.fillStyle = '#B82E3A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('STARLIGHT VOYAGE', w * 0.5, 172, w - 72);
    ctx2d.fillStyle = '#2E343E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('7:30 PM  ·  9:45 PM  ·  DOLBY', w * 0.5, 218, w - 72);
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.34, metalness: 0.04,
    emissive: '#FFE8B8', emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: '#FFF5DC', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.85
  });

  const matDecalBack = makeCanvasDecal('mat_cinema_service_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.fillRect(18, 18, w - 36, 30);
    ctx2d.fillStyle = '#1E222B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE · 240V', w * 0.5, 34, w - 52);
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('MARQUEE LIGHTBOX UNIT', w * 0.5, 74, w - 44);
    ctx2d.fillStyle = '#9AA5B4';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('SERVICE ACCESS PANEL', w * 0.5, 102, w - 44);
  }, {
    width: 256, height: 128,
    transparent: false,
    roughness: 0.42, metalness: 0.30
  });

  const matCrownDecal = makeCanvasDecal('mat_cinema_crown_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232832';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFE4A3';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CINEMA', w * 0.5, h * 0.5 + 2, w - 48);
  }, {
    width: 256, height: 96,
    transparent: false,
    roughness: 0.30, metalness: 0.18,
    emissive: '#FFD98A', emissiveIntensity: nightMode ? 0.95 : 0.10,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFD98A', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const bHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_sign_primary) matByName.mat_sign_primary.color.set(p.primary);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_panel) matByName.mat_sign_panel.color.set(p.panel);
    if (matByName.mat_sign_bulb) {
      matByName.mat_sign_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_sign_bulb, bHex, 0.25);
      setNightEmissive(matByName.mat_sign_bulb, bHex, 1.65);
    }
    if (matByName.mat_cinema_marquee_decal) {
      setDayEmissive(matByName.mat_cinema_marquee_decal, '#FFF5DC', 0.12);
      setNightEmissive(matByName.mat_cinema_marquee_decal, '#FFE8B8', 0.85);
    }
    if (matByName.mat_cinema_crown_decal) {
      setDayEmissive(matByName.mat_cinema_crown_decal, '#FFE8B8', 0.10);
      setNightEmissive(matByName.mat_cinema_crown_decal, '#FFD98A', 0.95);
    }
  });

  // 1. Stepped Plinth Base & Anchor Collar
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('sign_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, L.collarH, L.plinthD * 0.78, 0.014 * S, 2, L.smooth));
  const collarMesh = markNamedPart(makeMesh('sign_plinth_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Twin Art-Deco Support Stanchions, Footplates, Rings & Knee Braces
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.016 * S, 2, L.smooth));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.09 * S, 0.036 * S, L.postD + 0.09 * S, 0.010 * S, 1, 2.6));
  const ringGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.032 * S, L.postD + 0.028 * S, 0.008 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.018 * S, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const post = markNamedPart(makeMesh(`sign_stanchion_${tag}`, postGeo, matTrim));
    post.position.set(px, L.plinthH + L.collarH + L.postH * 0.5 - 0.018 * S, 0);
    animGroup.add(post);

    const flange = makeMesh(`sign_flange_${tag}`, flangeGeo, matBrass);
    flange.position.set(px, L.plinthH + L.collarH + 0.012 * S, 0);
    animGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`sign_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matTrim);
        bolt.position.set(px + bx * (L.postW * 0.5 + 0.022 * S), L.plinthH + L.collarH + 0.034 * S, bz * (L.postD * 0.5 + 0.022 * S));
        animGroup.add(bolt);
      }
    }

    for (const [rIdx, ry] of [[1, 0.28], [2, 0.62], [3, 0.90]]) {
      const ring = makeMesh(`sign_post_ring_${tag}_${rIdx}`, ringGeo, matBrass);
      ring.position.set(px, L.plinthH + L.collarH + L.postH * ry, 0);
      animGroup.add(ring);
    }

    makeStrutBetween(
      `sign_knee_brace_${tag}`,
      [px - sx * (L.postW * 0.35), L.boxBotY - 0.24 * S, 0],
      [px - sx * (L.postW * 0.35 + 0.22 * S), L.boxBotY + 0.02 * S, 0],
      [0.018 * S, 0.018 * S],
      matBrass,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  postGeo.dispose(); flangeGeo.dispose(); ringGeo.dispose(); boltGeo.dispose();

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.postW * 0.6, 0.085 * S, 0.095 * S, 0.012 * S, 2, L.smooth));
  const crossBeam = markNamedPart(makeMesh('sign_cross_beam', crossBeamGeo, matPrimary));
  crossBeam.position.set(0, L.plinthH + L.collarH + L.postH * 0.36, 0);
  animGroup.add(crossBeam);
  crossBeamGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.13 * S, 0.014 * S, 2, L.smooth));
  const junctionBox = markNamedPart(makeMesh('sign_junction_box', junctionGeo, matTrim));
  junctionBox.position.set(0, L.plinthH + L.collarH + L.postH * 0.36, -0.055 * S);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  const conduitGeo = makeTaperedTube(
    [
      [0, L.plinthH + L.collarH - 0.01 * S, -0.06 * S],
      [0, L.plinthH + L.collarH + L.postH * 0.36, -0.08 * S],
      [0, L.boxBotY - 0.12 * S, -0.11 * S],
      [0, L.boxBotY + 0.04 * S, -0.07 * S]
    ],
    L.rConduit, 12, 8, { profile: 'round' }
  );
  const conduitMesh = makeMesh('sign_power_conduit', conduitGeo, matBrass);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 3. Main Recessed Lightbox Cabinet, Backlit Letterboard & Protective Front Glass
  const cabinetGeo = makeRecessedPanel(L.signW, L.signH, L.boxD, L.frameBorder, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('cinema_lightbox_cabinet', cabinetGeo, matPrimary));
  cabinetMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const innerW = L.signW - L.frameBorder * 2 - 0.018 * S;
  const innerH = L.signH - L.frameBorder * 2 - 0.018 * S;
  const boardThick = 0.018 * S;
  const boardZ = L.boxD * 0.5 - L.recessDepth + boardThick * 0.5 + 0.008 * S;
  const boardGeo = makeRoundedBox(innerW, innerH, boardThick, 0.006 * S, 1, 2.5);
  const letterBoardMesh = markNamedPart(makeMesh('cinema_letterboard_backing', boardGeo, matPanel));
  letterBoardMesh.position.set(0, L.boxCenterY, boardZ);
  animGroup.add(letterBoardMesh);
  boardGeo.dispose();

  mountSurfaceDecal('cinema_marquee_face', letterBoardMesh, matDecalFront, [innerW * 0.96, innerH * 0.95], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(innerW + 0.012 * S, innerH + 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  const frontGlass = markNamedPart(makeMesh('cinema_front_glass', glassGeo, matGlass, false));
  frontGlass.position.set(0, L.boxCenterY, L.boxD * 0.5 - 0.018 * S);
  animGroup.add(frontGlass);
  glassGeo.dispose();

  // 4. Stepped Art-Deco Brass Bezel Molding, Corner Caps & Flank Brackets
  const topTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.036 * S, 0.044 * S, L.boxD + 0.036 * S, 0.010 * S, 2, L.smooth));
  const topTrim = makeMesh('sign_bezel_top', topTrimGeo, matBrass);
  topTrim.position.set(0, L.boxBotY + L.signH - 0.010 * S, 0);
  animGroup.add(topTrim);
  const botTrim = makeMesh('sign_bezel_bottom', topTrimGeo, matBrass);
  botTrim.position.set(0, L.boxBotY + 0.010 * S, 0);
  animGroup.add(botTrim);
  topTrimGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.signH * 0.84, 0.095 * S, 0.010 * S, 2, L.smooth));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.boxD + 0.048 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideRib = markNamedPart(makeMesh(`sign_side_rib_${tag}`, sideRibGeo, matTrim));
    sideRib.position.set(sx * (L.signW * 0.5 + 0.014 * S), L.boxCenterY, 0);
    animGroup.add(sideRib);

    for (const sy of [-1, 1]) {
      const cap = makeMesh(`sign_corner_cap_${tag}_${sy > 0 ? 't' : 'b'}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.signW * 0.5 - 0.022 * S), L.boxCenterY + sy * (L.signH * 0.5 - 0.022 * S), 0);
      animGroup.add(cap);

      const rivet = makeMesh(`sign_corner_rivet_${tag}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.signW * 0.5 - 0.022 * S), L.boxCenterY + sy * (L.signH * 0.5 - 0.022 * S), L.boxD * 0.5 + 0.026 * S);
      animGroup.add(rivet);
    }
  }
  sideRibGeo.dispose(); cornerCapGeo.dispose(); rivetGeo.dispose();

  // Asymmetric Side Breaker Switch Box (Left Flank)
  const breakerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.18 * S, 0.11 * S, 0.012 * S, 1, 2.6));
  const breakerBox = markNamedPart(makeMesh('sign_breaker_box', breakerGeo, matTrim));
  breakerBox.position.set(-L.signW * 0.5 - 0.042 * S, L.boxBotY + 0.24 * S, -0.02 * S);
  animGroup.add(breakerBox);
  breakerGeo.dispose();

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.075 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const breakerLever = makeMesh('sign_breaker_lever', leverGeo, matBrass);
  breakerLever.position.set(-L.signW * 0.5 - 0.082 * S, L.boxBotY + 0.26 * S, 0.01 * S);
  breakerLever.rotation.z = -0.35;
  animGroup.add(breakerLever);
  leverGeo.dispose();

  // 5. Rear Service Access Hatch, Louver Vents & Spec Plate (back_34 Polish)
  const hatchW = L.signW * 0.62;
  const hatchH = L.signH * 0.66;
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.026 * S, 0.010 * S, 2, L.smooth));
  const rearHatch = markNamedPart(makeMesh('sign_rear_service_hatch', hatchGeo, matTrim));
  rearHatch.position.set(0, L.boxCenterY, -L.boxD * 0.5 - 0.012 * S);
  animGroup.add(rearHatch);
  hatchGeo.dispose();

  mountSurfaceDecal('sign_rear_spec_plate', rearHatch, matDecalBack, [hatchW * 0.52, hatchH * 0.36], {
    face: '-z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW * 0.68, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`sign_rear_louver_${li + 1}`, louverGeo, matBrass);
    louver.position.set(0, L.boxCenterY - hatchH * 0.14 - li * 0.045 * S, -L.boxD * 0.5 - 0.026 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.075 * S, 0.026 * S, 0.006 * S, 1, 2.5));
  for (const [hIdx, hy] of [[1, 0.24], [2, -0.24]]) {
    const hinge = makeMesh(`sign_rear_hinge_${hIdx}`, hingeGeo, matBrass);
    hinge.position.set(hatchW * 0.5 + 0.006 * S, L.boxCenterY + hatchH * hy, -L.boxD * 0.5 - 0.016 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 6. Top Rain-Shedding Hood & Ventilation Caps (top_down Polish)
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.10 * S, L.hoodH, L.boxD + 0.12 * S, 0.016 * S, 2, L.smooth, 0.96));
  const hoodMesh = markNamedPart(makeMesh('sign_top_hood', hoodGeo, matTrim));
  hoodMesh.position.set(0, L.boxBotY + L.signH + L.hoodH * 0.5 - 0.006 * S, 0.012 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const ventCapGeo = new THREE.CylinderGeometry(0.032 * S, 0.042 * S, 0.036 * S, 10);
  for (const sx of [-1, 1]) {
    const ventCap = makeMesh(`sign_roof_vent_${sx > 0 ? 'l' : 'r'}`, ventCapGeo, matBrass);
    ventCap.position.set(sx * (L.signW * 0.38), L.hoodTopY + 0.010 * S, -0.02 * S);
    animGroup.add(ventCap);
  }
  ventCapGeo.dispose();

  // 7. Marquee Chase-Bulb Perimeter (bulbRows = 1, 2, or 3)
  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
  const socketGeo = new THREE.CylinderGeometry(L.rSocket, L.rSocket * 1.12, 0.020 * S, 8);
  const bulbZ = L.boxD * 0.5 + 0.016 * S;
  const hCount = Math.max(5, Math.round(signWidth * 5.2));
  const halfSpanX = L.signW * 0.5 - L.frameBorder * 0.54;
  const halfSpanY = L.signH * 0.5 - L.frameBorder * 0.54;

  for (let i = 0; i < hCount; i++) {
    const t = hCount > 1 ? i / (hCount - 1) : 0.5;
    const bx = -halfSpanX + t * halfSpanX * 2;
    for (const sy of [-1, 1]) {
      const by = L.boxCenterY + sy * halfSpanY;
      const bTag = `${sy > 0 ? 't' : 'b'}_${i + 1}`;
      const sock = makeMesh(`sign_bulb_sock_${bTag}`, socketGeo, matBrass);
      sock.rotation.x = Math.PI / 2;
      sock.position.set(bx, by, bulbZ - 0.010 * S);
      animGroup.add(sock);

      const bulb = makeMesh(`sign_bulb_${bTag}`, bulbGeo, matBulb, false);
      bulb.position.set(bx, by, bulbZ + 0.008 * S);
      animGroup.add(bulb);
    }
  }

  if (bulbRows >= 2) {
    const vCount = 4;
    for (let j = 1; j <= vCount; j++) {
      const t = j / (vCount + 1);
      const by = L.boxCenterY - halfSpanY + t * halfSpanY * 2;
      for (const sx of [-1, 1]) {
        const bx = sx * halfSpanX;
        const bTag = `${sx > 0 ? 'l' : 'r'}_${j}`;
        const sock = makeMesh(`sign_bulb_sock_${bTag}`, socketGeo, matBrass);
        sock.rotation.x = Math.PI / 2;
        sock.position.set(bx, by, bulbZ - 0.010 * S);
        animGroup.add(sock);

        const bulb = makeMesh(`sign_bulb_${bTag}`, bulbGeo, matBulb, false);
        bulb.position.set(bx, by, bulbZ + 0.008 * S);
        animGroup.add(bulb);
      }
    }
  }

  if (bulbRows >= 3) {
    for (const sy of [-1, 1]) {
      const ny = L.boxCenterY + sy * (L.signH * 0.5 + 0.022 * S);
      const neonGeo = makeTaperedTube(
        [
          [-L.signW * 0.44, ny, L.boxD * 0.5 + 0.024 * S],
          [0, ny, L.boxD * 0.5 + 0.028 * S],
          [L.signW * 0.44, ny, L.boxD * 0.5 + 0.024 * S]
        ],
        0.012 * S, 10, 8, { profile: 'round' }
      );
      const neonBar = makeMesh(`sign_neon_rail_${sy > 0 ? 'top' : 'bot'}`, neonGeo, matBulb, false);
      animGroup.add(neonBar);
      neonGeo.dispose();
    }
  }
  bulbGeo.dispose(); socketGeo.dispose();

  // 8. Optional Art-Deco Crown Marquee Topper (hasCrownMarquee)
  let topSocketY = L.hoodTopY + 0.015 * S;
  if (hasCrownMarquee) {
    const crownW = L.signW * 0.62;
    const crownBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-crownW * 0.54, 0],
        [crownW * 0.54, 0],
        [crownW * 0.44, L.crownH * 0.72],
        [crownW * 0.22, L.crownH],
        [-crownW * 0.22, L.crownH],
        [-crownW * 0.44, L.crownH * 0.72]
      ],
      0.16 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }
    ));
    const crownBase = markNamedPart(makeMesh('cinema_crown_marquee', crownBaseGeo, matPrimary));
    crownBase.position.set(0, L.hoodTopY - 0.018 * S, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const badgeW = crownW * 0.72;
    const badgeH = L.crownH * 0.48;
    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.032 * S, 0.008 * S, 1, 2.5));
    const crownBadge = markNamedPart(makeMesh('cinema_crown_badge', badgeGeo, matTrim));
    crownBadge.position.set(0, L.hoodTopY + L.crownH * 0.38, 0.088 * S);
    animGroup.add(crownBadge);
    badgeGeo.dispose();

    mountSurfaceDecal('cinema_crown_label', crownBadge, matCrownDecal, [badgeW * 0.90, badgeH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, 0],
        [0.20 * S, 0],
        [0.14 * S, 0.16 * S],
        [0, 0.22 * S]
      ],
      0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const wing = makeMesh(`cinema_crown_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
      wing.position.set(sx * (crownW * 0.46), L.hoodTopY - 0.012 * S, 0);
      if (sx < 0) wing.rotation.y = Math.PI;
      animGroup.add(wing);
    }
    wingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.13 * S], [0.065 * S, 0.04 * S], [0.036 * S, 0], [-0.036 * S, 0], [-0.065 * S, 0.04 * S]],
      0.042 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const finial = markNamedPart(makeMesh('cinema_crown_finial', finialGeo, matBrass));
    finial.position.set(0, L.hoodTopY + L.crownH - 0.022 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const topBulbGeo = new THREE.SphereGeometry(L.rBulb * 0.92, 8, 6);
    for (const [ti, tx, ty] of [[1, -crownW * 0.22, 0.82], [2, 0, 1.06], [3, crownW * 0.22, 0.82]]) {
      const tb = makeMesh(`cinema_crown_bulb_${ti}`, topBulbGeo, matBulb, false);
      tb.position.set(tx, L.hoodTopY + L.crownH * ty, 0.095 * S);
      animGroup.add(tb);
    }
    topBulbGeo.dispose();

    topSocketY = L.hoodTopY + L.crownH + 0.11 * S;
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.signW * 0.5 - 0.032 * S, L.boxCenterY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.signW * 0.5 + 0.032 * S, L.boxCenterY, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cinema_sign_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}