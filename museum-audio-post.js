// Asset: museum_audio_post | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'museum_audio_post',
  name: 'Museum Audio Post',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_audio_guide', 'openable_drawer', 'service_door', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'audio', 'kiosk', 'pedestal', 'exhibit', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of angled audio console deck for small exhibit cards or tactile props',
    interior_socket: 'Inside pull-out museum brochure tray for guide pamphlets or audio tokens',
    slot_1: 'Upper rear console ledge for exhibit number badge or small status beacon'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'curator_mahogany',
      options: ['curator_mahogany', 'gallery_ivory', 'obsidian_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.98,
      max: 1.38,
      step: 0.05
    },
    hasDualHandsets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasOverheadLight: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Curator Mahogany Post',
      values: {
        colorway: 'curator_mahogany',
        accentColor: '',
        postHeight: 1.18,
        hasDualHandsets: true,
        hasOverheadLight: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Accessible Gallery Ivory',
      values: {
        colorway: 'gallery_ivory',
        accentColor: '',
        postHeight: 0.98,
        hasDualHandsets: false,
        hasOverheadLight: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Obsidian Service Open',
      values: {
        colorway: 'obsidian_brass',
        accentColor: '',
        postHeight: 1.38,
        hasDualHandsets: true,
        hasOverheadLight: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'After-Hours Illuminated Post',
      values: {
        colorway: 'obsidian_brass',
        accentColor: '#00E5FF',
        postHeight: 1.22,
        hasDualHandsets: true,
        hasOverheadLight: true,
        openAmount: 0.4,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Solo Ivory Listening Stand',
      values: {
        colorway: 'gallery_ivory',
        accentColor: '#FF9E2C',
        postHeight: 1.12,
        hasDualHandsets: false,
        hasOverheadLight: true,
        openAmount: 0.2,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'museum_vitrine_case',
    'velvet_stanchion_barrier',
    'gallery_bench_oak',
    'exhibit_plaque_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['curator_mahogany', 'gallery_ivory', 'obsidian_brass'], 'curator_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 0.98, 1.38, 1.18);
  const hasDualHandsets = options.hasDualHandsets !== undefined ? Boolean(options.hasDualHandsets) : true;
  const hasOverheadLight = options.hasOverheadLight !== undefined ? Boolean(options.hasOverheadLight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, postHeight, hasDualHandsets, hasOverheadLight, openAmount, nightMode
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
    curator_mahogany: {
      body: '#6B3E26',
      trim: '#D4A24C',
      dark: '#2F343D',
      pad: '#4A2C20',
      pamphletA: '#C93B4B',
      pamphletB: '#2F6FD6',
      glow: '#FF9E2C'
    },
    gallery_ivory: {
      body: '#EAE3D5',
      trim: '#C2A05A',
      dark: '#3D4450',
      pad: '#5A4A3E',
      pamphletA: '#3B8C5A',
      pamphletB: '#2F6FD6',
      glow: '#FF9E2C'
    },
    obsidian_brass: {
      body: '#2C313A',
      trim: '#DFB054',
      dark: '#1C2026',
      pad: '#3B2822',
      pamphletA: '#D4A24C',
      pamphletB: '#C93B4B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.curator_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const footH = 0.018;
  const plinthBotH = 0.046;
  const plinthTopH = 0.036;
  const plinthTopY = footH + plinthBotH + plinthTopH;
  const neckH = 0.068;
  const consoleH = 0.105;
  const colH = Math.max(0.68, postHeight - plinthTopY - neckH - consoleH * 0.55);
  const colW = 0.285;
  const colD = 0.245;
  const consoleW = 0.44;
  const consoleD = 0.32;
  const consoleY = plinthTopY + colH + neckH + consoleH * 0.32;
  const consoleTiltX = 0.46;
  const drawerW = 0.21;
  const drawerH = 0.088;
  const drawerD = 0.185;
  const drawerStroke = 0.165;
  const drawerY = plinthTopY + colH * 0.42;
  const doorW = 0.20;
  const doorH = Math.min(0.42, colH * 0.52);
  const doorY = plinthTopY + colH * 0.44;

  const L = strictLayout({
    S, footH, plinthBotH, plinthTopH, plinthTopY, neckH, consoleH,
    colH, colW, colD, consoleW, consoleD, consoleY, consoleTiltX,
    drawerW, drawerH, drawerD, drawerStroke, drawerY,
    doorW, doorH, doorY,
    hasDualHandsets, hasOverheadLight
  });

  const bodyRough = colorway === 'gallery_ivory' ? 0.56 : 0.72;
  const matBody = makeMat('mat_post_body', colorway === 'curator_mahogany' ? 'wood_natural' : 'primary_surface', {
    color: pal.body, roughness: bodyRough, metalness: 0.03,
    microKind: colorway === 'curator_mahogany' ? 'wood' : 'panel_lines'
  });
  const matBrass = makeMat('mat_post_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_post_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
  });
  const matLeather = makeMat('mat_post_leather', 'secondary_trim', {
    color: pal.pad, roughness: 0.82, metalness: 0.02, microKind: 'leather'
  });
  const matKnurl = makeMat('mat_post_knurl', 'metal_hardware', {
    color: pal.trim, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_post_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_post_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_post_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_post_status_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.06,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.35,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.45
  });
  const matPamphletA = makeMat('mat_post_pamphlet_a', 'cloth_accent', {
    color: pal.pamphletA, roughness: 0.78, metalness: 0.02
  });
  const matPamphletB = makeMat('mat_post_pamphlet_b', 'cloth_accent', {
    color: pal.pamphletB, roughness: 0.78, metalness: 0.02
  });

  const matScreenDecal = makeCanvasDecal('mat_audio_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121923';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TRACK 04 · DYNASTY BRONZE', 28, 52, w - 56);
    ctx2d.fillStyle = '#8FA6BF';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('EN  ·  BM  ·  ZH  ·  TA', 28, 82, w - 56);
    const barCount = 24;
    const barAreaW = w - 64;
    const barStep = barAreaW / barCount;
    for (let i = 0; i < barCount; i++) {
      const ratio = 0.22 + 0.78 * Math.abs(Math.sin(i * 0.62 + 0.8));
      const bh = 74 * ratio;
      ctx2d.fillStyle = i < 14 ? glowHex : '#324256';
      ctx2d.fillRect(32 + i * barStep, 174 - bh * 0.5, barStep * 0.64, bh);
    }
    ctx2d.fillStyle = '#253242';
    ctx2d.fillRect(28, 218, w - 56, 10);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 218, (w - 56) * 0.56, 10);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('01:42 / 03:15', w - 28, 82, 180);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matPlaqueDecal = makeCanvasDecal('mat_audio_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#261C12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D07B';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GALLERY 04', w * 0.5, 58, w - 40);
    ctx2d.fillStyle = '#E8DCC6';
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('AUDIO GUIDE STATION', w * 0.5, 96, w - 40);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.38 });

  const matSpeakerDecal = makeCanvasDecal('mat_audio_speaker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#0D1014';
    for (let r = 18; r <= 78; r += 20) {
      const cnt = Math.max(6, Math.round(r * 0.32));
      for (let i = 0; i < cnt; i++) {
        const a = (i / cnt) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5 + Math.cos(a) * r, h * 0.5 + Math.sin(a) * r, 5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 6, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.32, clipCircle: true });

  const matMedallionDecal = makeCanvasDecal('mat_audio_medallion_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2218';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB054';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D07B';
    ctx2d.font = 'bold 88px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('04', w * 0.5, h * 0.62, w * 0.68);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.42, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.curator_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_post_body) matByName.mat_post_body.color.set(p.body);
    if (matByName.mat_post_brass) matByName.mat_post_brass.color.set(p.trim);
    if (matByName.mat_post_knurl) matByName.mat_post_knurl.color.set(p.trim);
    if (matByName.mat_post_dark) matByName.mat_post_dark.color.set(p.dark);
    if (matByName.mat_post_leather) matByName.mat_post_leather.color.set(p.pad);
    if (matByName.mat_post_pamphlet_a) matByName.mat_post_pamphlet_a.color.set(p.pamphletA);
    if (matByName.mat_post_pamphlet_b) matByName.mat_post_pamphlet_b.color.set(p.pamphletB);
    if (matByName.mat_post_glow) {
      matByName.mat_post_glow.color.set(g);
      setDayEmissive(matByName.mat_post_glow, g, 0.26);
      setNightEmissive(matByName.mat_post_glow, g, 1.55);
    }
    if (matByName.mat_audio_screen_decal) {
      setDayEmissive(matByName.mat_audio_screen_decal, '#FFFFFF', 0.28);
      setNightEmissive(matByName.mat_audio_screen_decal, '#FFFFFF', 1.15);
    }
    if (matByName.mat_post_status_led) {
      setDayEmissive(matByName.mat_post_status_led, '#3FB950', 0.35);
      setNightEmissive(matByName.mat_post_status_led, '#3FB950', 1.45);
    }
  });

  // 1. Stepped Floor Plinth & Leveling Feet
  const footGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.028, 0.008], [0.020, L.footH + 0.008], [0, L.footH + 0.008]], 10);
  const boltGeo = new THREE.SphereGeometry(0.011, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * 0.19;
      const fz = sz * 0.18;
      const foot = makeMesh(`post_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const bolt = makeMesh(`post_plinth_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(fx, L.footH + L.plinthBotH + 0.002, fz);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();

  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.47, L.plinthBotH, 0.45, 0.014, 2, roleProfile.smoothness));
  const plinthBot = markNamedPart(makeMesh('post_plinth_base', plinthBotGeo, matDark));
  plinthBot.position.set(0, L.footH + L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.37, L.plinthTopH + 0.008, 0.35, 0.012, 2, roleProfile.smoothness, 0.94));
  const plinthTop = markNamedPart(makeMesh('post_plinth_collar', plinthTopGeo, matBrass));
  plinthTop.position.set(0, L.footH + L.plinthBotH + L.plinthTopH * 0.5 - 0.002, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // 2. Tapered Pedestal Column & Side Fluting Trim
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH + 0.016, L.colD, 0.016, 2, roleProfile.smoothness, 0.92));
  const colMesh = markNamedPart(makeMesh('post_column_body', colGeo, matBody));
  colMesh.position.set(0, L.plinthTopY + L.colH * 0.5 - 0.004, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, L.colH * 0.84, 0.022, 0.005, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const strip = makeMesh(`post_column_flute_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, trimStripGeo, matBrass);
      strip.position.set(sx * (L.colW * 0.475), L.plinthTopY + L.colH * 0.5, sz * (L.colD * 0.46));
      animGroup.add(strip);
    }
  }
  trimStripGeo.dispose();

  // 3. Front Recessed Plaque Mounted Proud on +Z Column Face
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.205, 0.105, 0.016, 0.005, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('post_front_plaque', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, colMesh, '+z', 0.003, [0, L.colH * 0.28, 0], animGroup);
  plaqueFrameGeo.dispose();

  mountSurfaceDecal('post_plaque_text', plaqueFrame, matPlaqueDecal, [0.184, 0.088], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 4. Front Pull-Out Brochure Drawer Bay (Prismatic Slide)
  const drawerPocketGeo = makeRecessedPanel(L.drawerW + 0.036, L.drawerH + 0.032, 0.042, 0.014, 0.032, 0.005, { upAxis: '+z' });
  const drawerPocket = markNamedPart(makeMesh('post_drawer_bezel', drawerPocketGeo, matDark));
  drawerPocket.position.set(0, L.drawerY, L.colD * 0.5 - 0.006);
  animGroup.add(drawerPocket);
  drawerPocketGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_guide_pivot', animGroup, [0, L.drawerY, L.colD * 0.5 + 0.004], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_guide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014, L.drawerH * 0.76, 0.004, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('post_drawer_tray', drawerBoxGeo, matBody));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018, L.drawerH + 0.014, 0.020, 0.006, 2, 2.5));
  const drawerFront = makeMesh('post_drawer_front', drawerFrontGeo, matBody);
  drawerFront.position.set(0, 0, 0.006);
  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.018, 0.022, 0.005, 1, 2.6));
  const drawerPull = makeMesh('post_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, 0.020);
  drawerOff.add(drawerFront, drawerPull);
  drawerFrontGeo.dispose(); drawerPullGeo.dispose();

  const pamphletGeo = makeRoundedBox(0.115, 0.008, 0.145, 0.002, 1, 2.5);
  for (let pi = 0; pi < 3; pi++) {
    const pMat = pi % 2 === 0 ? matPamphletA : matPamphletB;
    const pMesh = makeMesh(`post_brochure_${pi + 1}`, pamphletGeo, pMat);
    pMesh.position.set((pi - 1) * 0.008, -L.drawerH * 0.24 + pi * 0.009, -L.drawerD * 0.52);
    pMesh.rotation.y = (rand() - 0.5) * 0.10;
    drawerOff.add(pMesh);
  }
  pamphletGeo.dispose();

  // 5. Rear Service Bay & Outward-Swinging Access Door (-Z Face)
  const rearBayGeo = makeRecessedPanel(L.doorW + 0.028, L.doorH + 0.028, 0.056, 0.014, 0.044, 0.005, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('post_rear_service_bay', rearBayGeo, matDark));
  rearBay.position.set(0, L.doorY, -L.colD * 0.5 + 0.004);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const ampGeo = makeRoundedBox(L.doorW * 0.72, L.doorH * 0.44, 0.028, 0.005, 1, 2.6);
  const ampBox = makeMesh('post_rear_amp_module', ampGeo, matDark);
  ampBox.position.set(0, L.doorY + L.doorH * 0.10, -L.colD * 0.5 - 0.006);
  const ampLed = makeMesh('post_rear_amp_led', new THREE.SphereGeometry(0.009, 8, 6), matLed, false);
  ampLed.position.set(-L.doorW * 0.22, L.doorY + L.doorH * 0.20, -L.colD * 0.5 - 0.022);
  animGroup.add(ampBox, ampLed);
  ampGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorW * 0.5, L.doorY, -L.colD * 0.5 - 0.022], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.38, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.018, 0.006, 2, 2.5));
  const doorPanel = markNamedPart(makeMesh('post_rear_door_panel', doorPanelGeo, matBody));
  doorPanel.position.set(-L.doorW * 0.5, 0, -0.009);
  doorOff.add(doorPanel);
  doorPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.doorW * 0.64, 0.012, 0.012, 0.003, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`post_rear_louver_${li + 1}`, louverGeo, matDark);
    louver.position.set(-L.doorW * 0.5, -L.doorH * 0.26 + li * 0.028, -0.018);
    louver.rotation.x = 0.28;
    doorOff.add(louver);
  }
  louverGeo.dispose();

  const keyholeGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.014, 0.008], [0.009, 0.012], [0, 0.012]], 10);
  const keyhole = makeMesh('post_rear_keyhole', keyholeGeo, matBrass);
  keyhole.rotation.x = -Math.PI * 0.5;
  keyhole.position.set(-L.doorW + 0.032, 0.035, -0.018);
  doorOff.add(keyhole);
  keyholeGeo.dispose();

  const conduitGeo = makeTaperedTube([[0, L.plinthTopY + 0.04, -L.colD * 0.45], [0, L.plinthTopY - 0.02, -0.22], [0, 0.02, -0.24]], 0.014, 10, 8);
  const conduit = makeMesh('post_rear_power_conduit', conduitGeo, matRubber);
  animGroup.add(conduit);
  conduitGeo.dispose();

  // 6. Neck Collar & Angled Audio Console Lectern Head
  const neckGeo = makeLatheProfile([
    [0, 0], [0.118, 0], [0.112, 0.018], [0.088, L.neckH * 0.55], [0.106, L.neckH + 0.015], [0, L.neckH + 0.015]
  ], 16);
  const neckMesh = markNamedPart(makeMesh('post_console_neck', neckGeo, matBrass));
  neckMesh.position.set(0, L.plinthTopY + L.colH - 0.008, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const consoleGroup = makeGroup('post_console_head_group');
  consoleGroup.position.set(0, L.consoleY, 0.025);
  consoleGroup.rotation.x = L.consoleTiltX;
  animGroup.add(consoleGroup);

  const consoleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.022, 2, roleProfile.smoothness, 1.04));
  const consoleBody = markNamedPart(makeMesh('post_console_housing', consoleBodyGeo, matBody));
  consoleGroup.add(consoleBody);
  consoleBodyGeo.dispose();

  const deckBezelGeo = makeRecessedPanel(L.consoleW - 0.044, 0.026, L.consoleD - 0.044, 0.016, 0.018, 0.005, { upAxis: '+y' });
  const deckBezel = markNamedPart(makeMesh('post_console_deck', deckBezelGeo, matDark));
  deckBezel.position.set(0, L.consoleH * 0.5 - 0.004, 0);
  consoleGroup.add(deckBezel);
  deckBezelGeo.dispose();

  // Full-Bleed Audio Screen + Protective Glass Cover
  const screenBackGeo = makeRoundedBox(0.245, 0.010, 0.125, 0.003, 1, 2.6);
  const screenBack = markNamedPart(makeMesh('post_audio_screen_plate', screenBackGeo, matDark));
  screenBack.position.set(-0.048, L.consoleH * 0.5 - 0.002, -0.048);
  consoleGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('post_audio_screen_ui', screenBack, matScreenDecal, [0.232, 0.114], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: consoleGroup
  });

  const screenGlassGeo = makeRoundedBox(0.238, 0.005, 0.118, 0.002, 1, 2.6);
  const screenGlass = makeMesh('post_audio_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(-0.048, L.consoleH * 0.5 + 0.011, -0.048);
  consoleGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Circular Speaker Grille on Right Side of Console Deck
  const spkBezelGeo = makeLatheProfile([[0, 0], [0.052, 0], [0.052, 0.012], [0.046, 0.015], [0, 0.015]], 18);
  const spkBezel = markNamedPart(makeMesh('post_speaker_bezel', spkBezelGeo, matBrass));
  spkBezel.position.set(0.132, L.consoleH * 0.5 - 0.002, -0.048);
  consoleGroup.add(spkBezel);
  spkBezelGeo.dispose();

  mountSurfaceDecal('post_speaker_grille', spkBezel, matSpeakerDecal, [0.088, 0.088], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: consoleGroup
  });

  // Illuminated Tactile Playback Buttons & Knurled Rotary Volume Dial
  const playBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.022, 0.036, 0.007, 2, 2.4));
  const playBtn = markNamedPart(makeMesh('post_btn_play', playBtnGeo, matGlow, false));
  playBtn.position.set(-0.048, L.consoleH * 0.5 + 0.005, 0.072);
  consoleGroup.add(playBtn);
  playBtnGeo.dispose();

  const smBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.018, 0.030, 0.006, 1, 2.4));
  for (const [bTag, bx] of [['prev', -0.104], ['next', 0.008], ['lang', -0.152]]) {
    const btn = makeMesh(`post_btn_${bTag}`, smBtnGeo, matBrass);
    btn.position.set(bx, L.consoleH * 0.5 + 0.003, 0.072);
    consoleGroup.add(btn);
  }
  smBtnGeo.dispose();

  const dialGeo = makeLatheProfile([[0, 0], [0.028, 0], [0.028, 0.010], [0.024, 0.012], [0.022, 0.032], [0, 0.032]], 16);
  const volDial = markNamedPart(makeMesh('post_volume_dial', dialGeo, matKnurl));
  volDial.position.set(0.132, L.consoleH * 0.5 - 0.002, 0.068);
  consoleGroup.add(volDial);
  dialGeo.dispose();

  const jackGeo = makeLatheProfile([[0, 0], [0.012, 0], [0.012, 0.016], [0, 0.016]], 10);
  const jackMesh = makeMesh('post_headphone_jack', jackGeo, matBrass);
  jackMesh.rotation.x = Math.PI * 0.5;
  jackMesh.position.set(0.072, 0.0, L.consoleD * 0.5 - 0.004);
  consoleGroup.add(jackMesh);
  jackGeo.dispose();

  // 7. Side Listening Handset(s) & Draped Acoustic Cord
  const buildSideHandset = (sgn) => {
    const tag = sgn > 0 ? 'l' : 'r';
    const cradleX = sgn * (L.consoleW * 0.5 + 0.024);
    const cradleY = L.consoleY - 0.012;
    const cradleZ = 0.028;

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.056, 0.062, 0.008, 1, 2.5));
    const bracket = makeMesh(`post_cradle_bracket_${tag}`, bracketGeo, matBrass);
    bracket.position.set(sgn * (L.consoleW * 0.5 + 0.004), cradleY, cradleZ);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const handsetGroup = makeGroup(`post_handset_group_${tag}`);
    handsetGroup.position.set(cradleX + sgn * 0.028, cradleY, cradleZ);
    handsetGroup.rotation.set(0.18, 0, sgn * 0.08);
    animGroup.add(handsetGroup);

    const gripPts = [
      [0, -0.095, 0.018],
      [sgn * 0.016, -0.045, 0.006],
      [sgn * 0.020, 0.010, 0.0],
      [sgn * 0.012, 0.068, 0.008],
      [0, 0.112, 0.022]
    ];
    const gripGeo = makeTaperedTube(gripPts, [0.016, 0.019, 0.021, 0.019, 0.017], 14, 10);
    const gripMesh = markNamedPart(makeMesh(`post_handset_handle_${tag}`, gripGeo, matDark));
    handsetGroup.add(gripMesh);
    gripGeo.dispose();

    const cupGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.036, 0.018], [0.038, 0.030], [0.030, 0.036], [0, 0.036]], 14);
    const padGeo = new THREE.TorusGeometry(0.031, 0.009, 8, 16);
    for (const [cName, cy, cz, rx] of [['ear', 0.116, 0.024, 0.22], ['mic', -0.098, 0.020, -0.18]]) {
      const cup = makeMesh(`post_handset_${cName}_${tag}`, cupGeo, matBrass);
      cup.position.set(-sgn * 0.006, cy, cz);
      cup.rotation.z = sgn * Math.PI * 0.5;
      cup.rotation.x = rx;
      handsetGroup.add(cup);

      if (cName === 'ear') {
        const cushion = makeMesh(`post_handset_pad_${tag}`, padGeo, matLeather);
        cushion.position.set(-sgn * 0.040, cy, cz + 0.004);
        cushion.rotation.y = Math.PI * 0.5;
        handsetGroup.add(cushion);
      }
    }
    cupGeo.dispose(); padGeo.dispose();

    const cordPts = [
      [cradleX + sgn * 0.026, cradleY - 0.105, cradleZ + 0.016],
      [cradleX + sgn * 0.038, cradleY - 0.24, cradleZ + 0.024],
      [sgn * (L.colW * 0.5 + 0.055), cradleY - 0.34, cradleZ - 0.010],
      [sgn * (L.colW * 0.5 - 0.008), cradleY - 0.28, cradleZ - 0.018]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.009, 14, 8);
    const cordMesh = makeMesh(`post_handset_cord_${tag}`, cordGeo, matRubber);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  };

  buildSideHandset(1);
  if (L.hasDualHandsets) {
    buildSideHandset(-1);
  } else {
    const medGeo = makeLatheProfile([[0, 0], [0.056, 0], [0.056, 0.016], [0.048, 0.022], [0, 0.022]], 18);
    const med = markNamedPart(makeMesh('post_stop_medallion', medGeo, matBrass));
    med.rotation.z = Math.PI * 0.5;
    med.position.set(-L.colW * 0.5 + 0.004, L.plinthTopY + L.colH * 0.72, 0);
    animGroup.add(med);
    medGeo.dispose();

    mountSurfaceDecal('post_stop_number_decal', med, matMedallionDecal, [0.088, 0.088], {
      face: '-x',
      shape: 'circle',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 8. Arched Brass Gooseneck Reading Lamp (Optional Structure Knob)
  if (L.hasOverheadLight) {
    const flangeGeo = makeLatheProfile([[0, 0], [0.030, 0], [0.028, 0.014], [0.016, 0.028], [0, 0.028]], 12);
    const flange = makeMesh('post_lamp_flange', flangeGeo, matBrass);
    flange.position.set(0, L.consoleY + 0.088, -0.095);
    animGroup.add(flange);
    flangeGeo.dispose();

    const neckPts = [
      [0, L.consoleY + 0.105, -0.095],
      [0, L.consoleY + 0.245, -0.115],
      [0, L.consoleY + 0.325, -0.045],
      [0, L.consoleY + 0.310, 0.068]
    ];
    const armGeo = makeTaperedTube(neckPts, [0.011, 0.010, 0.009, 0.009], 16, 8);
    const armMesh = markNamedPart(makeMesh('post_lamp_gooseneck', armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.036, 0.056, 0.012, 2, 2.4));
    const hoodMesh = markNamedPart(makeMesh('post_lamp_hood', hoodGeo, matBrass));
    hoodMesh.position.set(0, L.consoleY + 0.305, 0.086);
    hoodMesh.rotation.x = 0.24;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const bulbGeo = makeRoundedBox(0.18, 0.012, 0.026, 0.005, 1, 2.4);
    const bulbMesh = makeMesh('post_lamp_diffuser', bulbGeo, matGlow, false);
    bulbMesh.position.set(0, L.consoleY + 0.289, 0.084);
    bulbMesh.rotation.x = 0.24;
    animGroup.add(bulbMesh);
    bulbGeo.dispose();
  }

  boltGeo.dispose();

  // 9. Standard Sockets & Colliders
  addSocket('tabletop_center', consoleGroup, [0, L.consoleH * 0.5 + 0.012, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.consoleY + 0.11, -0.095], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthBot, plinthTop, colMesh], {
    name: 'col_audio_post_column',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(consoleGroup, {
    name: 'col_audio_post_console',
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