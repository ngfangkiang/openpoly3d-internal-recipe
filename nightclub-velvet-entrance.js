// Asset: nightclub_velvet_entrance | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'nightclub_velvet_entrance',
  name: 'Nightclub Velvet Entrance',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_doors',
    'night_emissive_signage',
    'customizable_colorway'
  ],
  sceneTags: ['nightclub', 'velvet', 'vip', 'entrance', 'marquee', 'neon', 'stanchion', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed VIP vestibule behind the double doors for lounge props or lighting FX',
    slot_1: 'Front red-carpet entry threshold for welcoming props, signage, or status rings',
    top_stack: 'Centered atop the Art-Deco marquee crown for rooftop accents or spotlights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_velvet',
      options: ['crimson_velvet', 'midnight_vip', 'gatsby_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    entranceWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.3,
      min: 1.9,
      max: 2.8,
      step: 0.1
    },
    hasBouncerPodium: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasStanchionQueue: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Velvet VIP',
      values: {
        colorway: 'crimson_velvet',
        accentColor: '',
        entranceWidth: 2.3,
        hasBouncerPodium: true,
        hasStanchionQueue: true,
        openAmount: 0.15,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Side Door',
      values: {
        colorway: 'midnight_vip',
        accentColor: '',
        entranceWidth: 1.9,
        hasBouncerPodium: false,
        hasStanchionQueue: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Gatsby Club',
      values: {
        colorway: 'gatsby_gold',
        accentColor: '',
        entranceWidth: 2.8,
        hasBouncerPodium: true,
        hasStanchionQueue: true,
        openAmount: 0.7,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Neon Midnight Open',
      values: {
        colorway: 'crimson_velvet',
        accentColor: '#00E5FF',
        entranceWidth: 2.4,
        hasBouncerPodium: true,
        hasStanchionQueue: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Queue Lounge',
      values: {
        colorway: 'midnight_vip',
        accentColor: '#FF3B6B',
        entranceWidth: 2.5,
        hasBouncerPodium: false,
        hasStanchionQueue: true,
        openAmount: 0.5,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'neon_club_wall_sign',
    'vip_velvet_rope_stanchion',
    'art_deco_cocktail_bar',
    'nightclub_dj_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_velvet', 'midnight_vip', 'gatsby_gold'], 'crimson_velvet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const entranceWidth = clamp(options.entranceWidth, 1.9, 2.8, 2.3);
  const hasBouncerPodium = options.hasBouncerPodium !== undefined ? Boolean(options.hasBouncerPodium) : true;
  const hasStanchionQueue = options.hasStanchionQueue !== undefined ? Boolean(options.hasStanchionQueue) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, entranceWidth, hasBouncerPodium, hasStanchionQueue, openAmount, nightMode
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
    crimson_velvet: {
      stone: '#2B2D36',
      trimDark: '#1F222B',
      velvet: '#A61C34',
      leather: '#3B1E29',
      brass: '#D8A74A',
      neon: '#FF3B6B',
      warm: '#FFAE42',
      glass: '#9BD7F5'
    },
    midnight_vip: {
      stone: '#252A38',
      trimDark: '#1A1E2A',
      velvet: '#2F46A8',
      leather: '#222844',
      brass: '#C4CEDB',
      neon: '#00E5FF',
      warm: '#FFD166',
      glass: '#A4E2FF'
    },
    gatsby_gold: {
      stone: '#2C2A27',
      trimDark: '#1D1B18',
      velvet: '#1E6B52',
      leather: '#26382E',
      brass: '#E2B44B',
      neon: '#FFB02E',
      warm: '#FFE08A',
      glass: '#BCE3D6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_velvet;
  const neonHex = resolveHex(accentColor, pal.neon);

  const portalW = entranceWidth;
  const portalH = 2.68;
  const portalD = 0.62;
  const plinthH = 0.088;
  const plinthW = portalW + 0.68;
  const plinthD = 1.98;
  const portalZ = -0.50;
  const portalFrontZ = portalZ + portalD * 0.5;
  const portalBackZ = portalZ - portalD * 0.5;
  const borderW = portalW * 0.19;
  const openW = portalW - borderW * 2;
  const openH = portalH - borderW * 2;
  const recessD = 0.34;
  const doorH = openH - 0.036;
  const doorW = openW * 0.5 - 0.012;
  const doorD = 0.068;
  const doorBaseY = plinthH + borderW * 0.42;
  const doorZ = portalFrontZ - 0.15;
  const carpetW = openW * 0.92;
  const carpetH = 0.022;
  const carpetStartZ = doorZ - 0.04;
  const carpetEndZ = plinthD * 0.5 - 0.04;
  const carpetLen = carpetEndZ - carpetStartZ;
  const canopyY = plinthH + portalH - 0.16;
  const canopyD = 0.80;
  const canopyH = 0.16;
  const marqueeW = portalW * 0.86;
  const marqueeH = 0.42;
  const marqueeD = 0.18;
  const postH = 0.94;
  const postX = carpetW * 0.5 + 0.14;
  const postRearZ = portalFrontZ + 0.24;
  const postFrontZ = plinthD * 0.5 - 0.16;
  const podiumX = Math.min(plinthW * 0.5 - 0.24, postX + 0.34);
  const podiumZ = (postRearZ + postFrontZ) * 0.5 + 0.02;
  const rPostBase = 0.135;
  const rPostShaft = 0.026;
  const rRope = 0.023;
  const rPorthole = Math.min(0.14, doorW * 0.24);
  const smoothG2 = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    portalW, portalH, portalD,
    plinthH, plinthW, plinthD,
    portalZ, portalFrontZ, portalBackZ,
    borderW, openW, openH, recessD,
    doorH, doorW, doorD, doorBaseY, doorZ,
    carpetW, carpetH, carpetStartZ, carpetEndZ, carpetLen,
    canopyY, canopyD, canopyH,
    marqueeW, marqueeH, marqueeD,
    postH, postX, postRearZ, postFrontZ,
    podiumX, podiumZ,
    rPostBase, rPostShaft, rRope, rPorthole,
    smoothG2,
    hasBouncerPodium, hasStanchionQueue
  });

  const matStone = makeMat('mat_club_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
  });
  const matTrimDark = makeMat('mat_club_trim_dark', 'secondary_trim', {
    color: pal.trimDark, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.70, microKind: 'panel_lines'
  });
  const matVelvet = makeMat('mat_club_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_club_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.56, metalness: 0.04, microKind: 'leather'
  });
  const matBrass = makeMat('mat_club_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_club_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matNeon = makeMat('mat_club_neon', 'emissive_core', {
    color: neonHex, roughness: 0.14, metalness: 0.10,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matWarmBulb = makeMat('mat_club_warm_bulb', 'emissive_core', {
    color: pal.warm, roughness: 0.16, metalness: 0.08,
    emissive: pal.warm, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: pal.warm, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.warm, nightEmissiveIntensity: 1.25
  });

  const matMarqueeDecal = makeCanvasDecal('mat_club_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = neonHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CLUB VELVET', w * 0.5, h * 0.44, w - 76);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('★  VIP LOUNGE & STAGE  ★', w * 0.5, h * 0.76, w - 90);
  }, {
    width: 512, height: 160, roughness: 0.28, metalness: 0.14, transparent: false,
    dayEmissive: '#38223A', dayEmissiveIntensity: 0.22,
    nightEmissive: neonHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matGuestlistDecal = makeCanvasDecal('mat_club_guestlist_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFDF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8893A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#7A192D';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VIP LIST', w * 0.5, 44, w - 36);
    ctx2d.fillStyle = '#33303A';
    for (let i = 0; i < 6; i++) {
      const ly = 74 + i * 26;
      ctx2d.fillRect(28, ly, w - 76, 5);
      ctx2d.fillStyle = '#2E8B57';
      ctx2d.fillRect(w - 40, ly - 4, 14, 12);
      ctx2d.fillStyle = '#33303A';
    }
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_velvet;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_club_stone) matByName.mat_club_stone.color.set(p.stone);
    if (matByName.mat_club_trim_dark) matByName.mat_club_trim_dark.color.set(p.trimDark);
    if (matByName.mat_club_velvet) matByName.mat_club_velvet.color.set(p.velvet);
    if (matByName.mat_club_leather) matByName.mat_club_leather.color.set(p.leather);
    if (matByName.mat_club_brass) matByName.mat_club_brass.color.set(p.brass);
    if (matByName.mat_club_glass) matByName.mat_club_glass.color.set(p.glass);
    if (matByName.mat_club_neon) {
      matByName.mat_club_neon.color.set(nHex);
      setDayEmissive(matByName.mat_club_neon, nHex, 0.28);
      setNightEmissive(matByName.mat_club_neon, nHex, 1.55);
    }
    if (matByName.mat_club_warm_bulb) {
      matByName.mat_club_warm_bulb.color.set(p.warm);
      setDayEmissive(matByName.mat_club_warm_bulb, p.warm, 0.22);
      setNightEmissive(matByName.mat_club_warm_bulb, p.warm, 1.25);
    }
    if (matByName.mat_club_marquee_decal) {
      setDayEmissive(matByName.mat_club_marquee_decal, '#38223A', 0.22);
      setNightEmissive(matByName.mat_club_marquee_decal, nHex, 0.85);
    }
  });

  // 1. Stepped Entrance Plinth & Velvet Carpet Runner
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018, 2, L.smoothG2));
  const plinthMesh = markNamedPart(makeMesh('entrance_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = makeRoundedBox(L.plinthW + 0.016, 0.022, L.plinthD + 0.016, 0.008, 1, 2.5);
  const plinthTrim = makeMesh('plinth_brass_skirt', plinthTrimGeo, matBrass);
  plinthTrim.position.set(0, 0.016, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const carpetGeo = makeRoundedBox(L.carpetW, L.carpetH, L.carpetLen, 0.009, 2, 2.4);
  const carpetMesh = markNamedPart(makeMesh('velvet_carpet_runner', carpetGeo, matVelvet));
  carpetMesh.position.set(0, L.plinthH + L.carpetH * 0.5 - 0.004, L.carpetStartZ + L.carpetLen * 0.5);
  animGroup.add(carpetMesh);
  carpetGeo.dispose();

  const carpetRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, L.carpetH + 0.006, L.carpetLen + 0.016, 0.006, 1, 2.8));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`carpet_edge_rail_${side}`, carpetRailGeo, matBrass);
    rail.position.set(sx * (L.carpetW * 0.5 + 0.012), L.plinthH + L.carpetH * 0.5 - 0.002, L.carpetStartZ + L.carpetLen * 0.5);
    animGroup.add(rail);
  }
  carpetRailGeo.dispose();

  const frontLipGeo = new THREE.CylinderGeometry(0.014, 0.014, L.carpetW + 0.056, 10);
  frontLipGeo.rotateZ(Math.PI * 0.5);
  const frontLip = makeMesh('carpet_front_lip', frontLipGeo, matBrass);
  frontLip.position.set(0, L.plinthH + 0.010, L.carpetEndZ + 0.004);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  // 2. Recessed Nightclub Entrance Portal & Art-Deco Pilasters
  const portalGeo = makeRecessedPanel(L.portalW, L.portalH, L.portalD, L.borderW, L.recessD, 0.024, { face: '+z' });
  const portalMesh = markNamedPart(makeMesh('entrance_portal_wall', portalGeo, matStone));
  portalMesh.position.set(0, L.plinthH + L.portalH * 0.5 - 0.012, L.portalZ);
  animGroup.add(portalMesh);
  portalGeo.dispose();

  // Interior vestibule glowing lounge backdrop (visible when double doors swing open)
  const vestBackZ = L.portalFrontZ - L.recessD + 0.018;
  const vestPanelGeo = makeRoundedBox(L.openW - 0.06, L.openH - 0.06, 0.028, 0.008, 1, 2.4);
  const vestPanel = makeMesh('vestibule_velvet_backdrop', vestPanelGeo, matVelvet);
  vestPanel.position.set(0, L.plinthH + L.portalH * 0.5 - 0.012, vestBackZ);
  animGroup.add(vestPanel);
  vestPanelGeo.dispose();

  const vestGlowStripGeo = makeRoundedBox(L.openW - 0.24, 0.042, 0.020, 0.008, 1, 2.2);
  const vestGlowTop = makeMesh('vestibule_neon_header', vestGlowStripGeo, matNeon, false);
  vestGlowTop.position.set(0, L.plinthH + L.portalH - L.borderW - 0.10, vestBackZ + 0.018);
  animGroup.add(vestGlowTop);
  vestGlowStripGeo.dispose();

  const pilasterW = L.borderW * 0.72;
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, L.portalH - 0.08, 0.11, 0.018, 2, L.smoothG2));
  const fluteGeo = makeRoundedBox(0.022, L.portalH - 0.36, 0.028, 0.006, 1, 2.4);
  const pilasterBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW + 0.048, 0.18, 0.16, 0.014, 1, 2.6));
  const sconceFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.32, 0.068, 0.012, 1, 2.6));
  const sconceGlassGeo = new THREE.CylinderGeometry(0.036, 0.028, 0.22, 10);
  const sconceBulbGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.16, 8);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * (L.portalW * 0.5 - L.borderW * 0.5);
    const pilaster = makeMesh(`portal_pilaster_${side}`, pilasterGeo, matTrimDark);
    pilaster.position.set(px, L.plinthH + L.portalH * 0.5 - 0.01, L.portalFrontZ + 0.032);
    animGroup.add(pilaster);

    const pBase = makeMesh(`pilaster_plinth_${side}`, pilasterBaseGeo, matBrass);
    pBase.position.set(px, L.plinthH + 0.08, L.portalFrontZ + 0.044);
    animGroup.add(pBase);

    for (const fx of [-0.045, 0.045]) {
      const flute = makeMesh(`pilaster_flute_${side}_${fx > 0 ? 'a' : 'b'}`, fluteGeo, matBrass);
      flute.position.set(px + fx, L.plinthH + L.portalH * 0.5 + 0.04, L.portalFrontZ + 0.082);
      animGroup.add(flute);
    }

    const sconceFrame = makeMesh(`wall_sconce_frame_${side}`, sconceFrameGeo, matBrass);
    sconceFrame.position.set(px, L.plinthH + 1.62, L.portalFrontZ + 0.105);
    animGroup.add(sconceFrame);

    const sconceGlass = makeMesh(`wall_sconce_glass_${side}`, sconceGlassGeo, matGlass, false);
    sconceGlass.position.set(px, L.plinthH + 1.62, L.portalFrontZ + 0.145);
    animGroup.add(sconceGlass);

    const sconceBulb = makeMesh(`wall_sconce_bulb_${side}`, sconceBulbGeo, matWarmBulb, false);
    sconceBulb.position.set(px, L.plinthH + 1.62, L.portalFrontZ + 0.145);
    animGroup.add(sconceBulb);
  }
  pilasterGeo.dispose();
  fluteGeo.dispose();
  pilasterBaseGeo.dispose();
  sconceFrameGeo.dispose();
  sconceGlassGeo.dispose();
  sconceBulbGeo.dispose();

  // Top-Down Cornice Crown & Rooftop Transformer Detail
  const cornice1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.portalW + 0.18, 0.13, L.portalD + 0.18, 0.020, 2, L.smoothG2));
  const cornice1 = markNamedPart(makeMesh('portal_cornice_tier1', cornice1Geo, matTrimDark));
  cornice1.position.set(0, L.plinthH + L.portalH + 0.045, L.portalZ + 0.02);
  animGroup.add(cornice1);
  cornice1Geo.dispose();

  const cornice2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.portalW - 0.14, 0.10, L.portalD - 0.08, 0.016, 1, 2.6));
  const cornice2 = makeMesh('portal_cornice_tier2', cornice2Geo, matBrass);
  cornice2.position.set(0, L.plinthH + L.portalH + 0.155, L.portalZ + 0.01);
  animGroup.add(cornice2);
  cornice2Geo.dispose();

  const roofBoxGeo = makeRoundedBox(0.46, 0.16, 0.28, 0.018, 1, 2.5);
  const roofBox = makeMesh('rooftop_neon_transformer', roofBoxGeo, matTrimDark);
  roofBox.position.set(-L.portalW * 0.22, L.plinthH + L.portalH + 0.27, L.portalZ - 0.04);
  animGroup.add(roofBox);
  roofBoxGeo.dispose();

  // Back-3/4 Service Panel, Structural Ribs & Conduit Pipe
  const backPanelGeo = makeRoundedBox(L.portalW * 0.52, L.portalH * 0.62, 0.048, 0.014, 1, 2.5);
  const backPanel = makeMesh('portal_rear_service_panel', backPanelGeo, matTrimDark);
  backPanel.position.set(0, L.plinthH + L.portalH * 0.44, L.portalBackZ - 0.016);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.portalH - 0.18, 0.075, 0.012, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rib = makeMesh(`portal_rear_rib_${side}`, backRibGeo, matStone);
    rib.position.set(sx * (L.portalW * 0.36), L.plinthH + L.portalH * 0.5 - 0.02, L.portalBackZ - 0.024);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const conduitBoxGeo = makeRoundedBox(0.24, 0.30, 0.095, 0.012, 1, 2.6);
  const conduitBox = makeMesh('rear_power_box', conduitBoxGeo, matBrass);
  conduitBox.position.set(L.portalW * 0.20, L.plinthH + 1.15, L.portalBackZ - 0.056);
  animGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  makeStrutBetween(
    'rear_power_conduit',
    [L.portalW * 0.20, L.plinthH + 1.28, L.portalBackZ - 0.056],
    [L.portalW * 0.20, L.plinthH + L.portalH - 0.10, L.portalBackZ - 0.056],
    0.018, matBrass, { embed: 0.02, parent: animGroup }
  );

  // 3. Cantilevered Velvet Awning, Tie Rods & Illuminated Marquee Sign
  const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portalW + 0.08, L.canopyH, L.canopyD, 0.024, 2, L.smoothG2));
  const canopyMesh = markNamedPart(makeMesh('entrance_canopy', canopyGeo, matTrimDark));
  canopyMesh.position.set(0, L.canopyY, L.portalFrontZ + L.canopyD * 0.5 - 0.04);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const valenceGeo = makeRoundedBox(L.portalW + 0.11, 0.11, 0.042, 0.012, 1, 2.4);
  const valence = makeMesh('canopy_velvet_valence', valenceGeo, matVelvet);
  valence.position.set(0, L.canopyY - 0.068, L.portalFrontZ + L.canopyD - 0.045);
  animGroup.add(valence);
  valenceGeo.dispose();

  const downlightGeo = new THREE.CylinderGeometry(0.042, 0.048, 0.028, 10);
  for (const [dIdx, dx] of [[1, -L.openW * 0.32], [2, 0], [3, L.openW * 0.32]]) {
    const dl = makeMesh(`canopy_downlight_${dIdx}`, downlightGeo, matWarmBulb, false);
    dl.position.set(dx, L.canopyY - L.canopyH * 0.5 - 0.004, L.portalFrontZ + L.canopyD * 0.52);
    animGroup.add(dl);
  }
  downlightGeo.dispose();

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rodX = sx * (L.portalW * 0.5 - 0.10);
    makeStrutBetween(
      `canopy_tie_rod_${side}`,
      [rodX, L.canopyY + 0.34, L.portalFrontZ + 0.04],
      [rodX, L.canopyY + 0.04, L.portalFrontZ + L.canopyD - 0.12],
      0.015, matBrass, { embed: 0.02, parent: animGroup }
    );
  }

  // Hero Marquee Signboard with 512px Canvas Decal & Neon Arch Tube
  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.022, 2, L.smoothG2));
  const marqueeMesh = markNamedPart(makeMesh('club_marquee_sign', marqueeGeo, matTrimDark));
  marqueeMesh.position.set(0, L.canopyY + L.canopyH * 0.5 + L.marqueeH * 0.5 - 0.014, L.portalFrontZ + L.canopyD - 0.16);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  const marqueeFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.marqueeW * 0.52, -L.marqueeH * 0.52],
      [L.marqueeW * 0.52, -L.marqueeH * 0.52],
      [L.marqueeW * 0.52, L.marqueeH * 0.52],
      [L.marqueeW * 0.36, L.marqueeH * 0.72],
      [-L.marqueeW * 0.36, L.marqueeH * 0.72],
      [-L.marqueeW * 0.52, L.marqueeH * 0.52]
    ],
    0.055, 0.012, { axis: 'z', cornerRadius: 0.018, bevelSegments: 2 }
  ));
  const marqueeCrown = makeMesh('marquee_deco_crest', marqueeFrameGeo, matBrass);
  marqueeCrown.position.set(0, L.canopyY + L.canopyH * 0.5 + L.marqueeH * 0.5 - 0.014, L.portalFrontZ + L.canopyD - 0.205);
  animGroup.add(marqueeCrown);
  marqueeFrameGeo.dispose();

  mountSurfaceDecal('marquee_front_graphic', marqueeMesh, matMarqueeDecal, [L.marqueeW * 0.90, L.marqueeH * 0.84], {
    face: '+z',
    surfaceOffset: 0.005,
    parent: animGroup
  });

  const neonZ = L.portalFrontZ + L.canopyD - 0.068;
  const neonBaseY = L.canopyY + L.canopyH * 0.5 + L.marqueeH - 0.01;
  const neonArcPts = [
    [-L.marqueeW * 0.48, neonBaseY - 0.04, neonZ],
    [-L.marqueeW * 0.34, neonBaseY + 0.09, neonZ],
    [0, neonBaseY + 0.12, neonZ],
    [L.marqueeW * 0.34, neonBaseY + 0.09, neonZ],
    [L.marqueeW * 0.48, neonBaseY - 0.04, neonZ]
  ];
  const neonArcGeo = makeTaperedTube(neonArcPts, 0.018, 20, 8, { profile: 'round' });
  const neonArc = markNamedPart(makeMesh('marquee_neon_crown', neonArcGeo, matNeon, false));
  animGroup.add(neonArc);
  neonArcGeo.dispose();

  // 4. Articulated Tufted VIP Double Doors (door_l_pivot & door_r_pivot)
  const openRad = openAmount * 1.25;
  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorD, 0.014, 2, L.smoothG2));
  const kickplateGeo = makeRoundedBox(L.doorW - 0.04, 0.22, L.doorD + 0.012, 0.006, 1, 2.5);
  const portRingGeo = new THREE.TorusGeometry(L.rPorthole, 0.018, 8, 18);
  const portGlassGeo = new THREE.CylinderGeometry(L.rPorthole - 0.012, L.rPorthole - 0.012, L.doorD + 0.008, 16);
  portGlassGeo.rotateX(Math.PI * 0.5);
  const studGeo = new THREE.SphereGeometry(0.014, 8, 6);

  // Left door hinge sits at +openW/2 (character-left), right door hinge at -openW/2 (character-right)
  const doorConfigs = [
    { name: 'door_l_pivot', side: 'l', hingeX: L.openW * 0.5, leafDir: -1, rotSign: 1, limits: [0, 75] },
    { name: 'door_r_pivot', side: 'r', hingeX: -L.openW * 0.5, leafDir: 1, rotSign: -1, limits: [-75, 0] }
  ];

  for (const cfg of doorConfigs) {
    const dPivot = markNamedPart(mountPivotAtLocal(cfg.name, animGroup, [cfg.hingeX, L.doorBaseY, L.doorZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: cfg.limits },
      defaultOpenRatio: openAmount
    }));
    const dOffset = makeOffsetGroup(dPivot, `${cfg.side}_door_open_offset`, {
      rot: [0, cfg.rotSign * openRad, 0]
    });

    const cx = cfg.leafDir * (L.doorW * 0.5 + 0.004);
    const leaf = markNamedPart(makeMesh(`vip_door_leaf_${cfg.side}`, doorPanelGeo, matLeather));
    leaf.position.set(cx, L.doorH * 0.5, 0);
    dOffset.add(leaf);

    const kick = makeMesh(`door_kickplate_${cfg.side}`, kickplateGeo, matBrass);
    kick.position.set(cx, 0.13, 0);
    dOffset.add(kick);

    const portY = L.doorH * 0.72;
    const portRingF = makeMesh(`door_porthole_ring_f_${cfg.side}`, portRingGeo, matBrass);
    portRingF.position.set(cx, portY, L.doorD * 0.5 + 0.004);
    dOffset.add(portRingF);

    const portRingB = makeMesh(`door_porthole_ring_b_${cfg.side}`, portRingGeo, matBrass);
    portRingB.position.set(cx, portY, -L.doorD * 0.5 - 0.004);
    dOffset.add(portRingB);

    const portGlass = makeMesh(`door_porthole_glass_${cfg.side}`, portGlassGeo, matGlass, false);
    portGlass.position.set(cx, portY, 0);
    dOffset.add(portGlass);

    const handleX = cfg.leafDir * (L.doorW - 0.09);
    makeStrutBetween(
      `door_handle_bar_${cfg.side}`,
      [handleX, L.doorH * 0.36, L.doorD * 0.5 + 0.052],
      [handleX, L.doorH * 0.56, L.doorD * 0.5 + 0.052],
      0.015, matBrass, { embed: 0.005, parent: dOffset }
    );
    for (const [hIdx, hy] of [[1, L.doorH * 0.38], [2, L.doorH * 0.54]]) {
      makeStrutBetween(
        `door_handle_standoff_${cfg.side}_${hIdx}`,
        [handleX, hy, L.doorD * 0.5 - 0.01],
        [handleX, hy, L.doorD * 0.5 + 0.052],
        0.011, matBrass, { embed: 0.006, parent: dOffset }
      );
    }

    for (const [sIdx, sxOff, syOff] of [[1, -0.11, 0.38], [2, 0.11, 0.38], [3, -0.11, 0.54], [4, 0.11, 0.54]]) {
      const stud = makeMesh(`door_stud_${cfg.side}_${sIdx}`, studGeo, matBrass);
      stud.position.set(cx + sxOff, L.doorH * syOff, L.doorD * 0.5 + 0.004);
      dOffset.add(stud);
    }
  }
  doorPanelGeo.dispose();
  kickplateGeo.dispose();
  portRingGeo.dispose();
  portGlassGeo.dispose();
  studGeo.dispose();

  // 5. Stanchion Queue & Draped Velvet Ropes (hasStanchionQueue)
  if (L.hasStanchionQueue) {
    const stanchionProfile = [
      [0.0, 0.0],
      [L.rPostBase, 0.0],
      [L.rPostBase, 0.022],
      [L.rPostBase * 0.84, 0.052],
      [L.rPostBase * 0.36, 0.084],
      [L.rPostShaft * 1.18, 0.11],
      [L.rPostShaft, 0.14],
      [L.rPostShaft, L.postH - 0.12],
      [L.rPostShaft * 1.75, L.postH - 0.10],
      [L.rPostShaft * 1.75, L.postH - 0.075],
      [L.rPostShaft * 1.05, L.postH - 0.068],
      [0.052, L.postH - 0.044],
      [0.056, L.postH - 0.022],
      [0.036, L.postH - 0.004],
      [0.0, L.postH]
    ];
    const stanchionGeo = makeLatheProfile(stanchionProfile, 16);
    const claspGeo = new THREE.CylinderGeometry(0.028, 0.028, 0.055, 10);

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const px = sx * L.postX;
      for (const [tag, pz] of [['rear', L.postRearZ], ['front', L.postFrontZ]]) {
        const post = markNamedPart(makeMesh(`stanchion_post_${side}_${tag}`, stanchionGeo, matBrass));
        post.position.set(px, L.plinthH - 0.006, pz);
        animGroup.add(post);
      }

      const ropeY = L.plinthH + L.postH - 0.095;
      const ropePts = [];
      const steps = 8;
      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const z = L.postRearZ + (L.postFrontZ - L.postRearZ) * u;
        const sag = Math.sin(u * Math.PI) * 0.22;
        ropePts.push([px, ropeY - sag, z]);
      }
      const ropeGeo = makeTaperedTube(ropePts, L.rRope, 18, 10, { profile: 'round' });
      const ropeMesh = markNamedPart(makeMesh(`velvet_rope_${side}`, ropeGeo, matVelvet));
      animGroup.add(ropeMesh);
      ropeGeo.dispose();

      for (const [cTag, cz, rotX] of [['rear', L.postRearZ + 0.038, 0.55], ['front', L.postFrontZ - 0.038, -0.55]]) {
        const clasp = makeMesh(`rope_clasp_${side}_${cTag}`, claspGeo, matBrass);
        clasp.position.set(px, ropeY - 0.015, cz);
        clasp.rotation.x = rotX;
        animGroup.add(clasp);
      }
    }
    stanchionGeo.dispose();
    claspGeo.dispose();
  }

  // 6. Asymmetric VIP Bouncer Guestlist Podium (hasBouncerPodium)
  if (L.hasBouncerPodium) {
    const podBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.048, 0.38, 0.012, 1, 2.6));
    const podBase = makeMesh('bouncer_podium_base', podBaseGeo, matBrass);
    podBase.position.set(L.podiumX, L.plinthH + 0.020, L.podiumZ);
    animGroup.add(podBase);
    podBaseGeo.dispose();

    const podColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.98, 0.28, 0.020, 2, L.smoothG2, 1.12));
    const podCol = markNamedPart(makeMesh('bouncer_podium_column', podColGeo, matTrimDark));
    podCol.position.set(L.podiumX, L.plinthH + 0.52, L.podiumZ);
    animGroup.add(podCol);
    podColGeo.dispose();

    const deskTopY = L.plinthH + 1.03;
    const deskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.055, 0.36, 0.012, 1, 2.5));
    const desk = makeMesh('bouncer_podium_desk', deskGeo, matVelvet);
    desk.position.set(L.podiumX, deskTopY, L.podiumZ);
    desk.rotation.x = 0.28;
    animGroup.add(desk);
    deskGeo.dispose();

    const ledgerGeo = makeRoundedBox(0.26, 0.024, 0.22, 0.005, 1, 2.2);
    const ledger = makeMesh('vip_guestlist_ledger', ledgerGeo, matLeather);
    ledger.position.set(L.podiumX, deskTopY + 0.036, L.podiumZ + 0.01);
    ledger.rotation.x = 0.28;
    animGroup.add(ledger);
    ledgerGeo.dispose();

    mountSurfaceDecal('vip_guestlist_page', ledger, matGuestlistDecal, [0.22, 0.18], {
      face: '+y',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const lampPts = [
      [L.podiumX + 0.14, deskTopY + 0.04, L.podiumZ - 0.10],
      [L.podiumX + 0.16, deskTopY + 0.18, L.podiumZ - 0.11],
      [L.podiumX + 0.08, deskTopY + 0.23, L.podiumZ - 0.04],
      [L.podiumX + 0.02, deskTopY + 0.20, L.podiumZ + 0.01]
    ];
    const lampNeckGeo = makeTaperedTube(lampPts, 0.010, 12, 8, { profile: 'round' });
    const lampNeck = makeMesh('podium_lamp_neck', lampNeckGeo, matBrass);
    animGroup.add(lampNeck);
    lampNeckGeo.dispose();

    const lampShadeGeo = new THREE.CylinderGeometry(0.016, 0.036, 0.052, 10);
    const lampShade = makeMesh('podium_lamp_shade', lampShadeGeo, matWarmBulb, false);
    lampShade.position.set(L.podiumX + 0.02, deskTopY + 0.185, L.podiumZ + 0.01);
    lampShade.rotation.x = 0.35;
    animGroup.add(lampShade);
    lampShadeGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.05, L.portalFrontZ - L.recessD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + L.carpetH, L.carpetEndZ - 0.18], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.plinthH + L.portalH + 0.21, L.portalZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(portalMesh, {
    name: 'col_entrance_portal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plinthMesh, {
    name: 'col_entrance_plinth',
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