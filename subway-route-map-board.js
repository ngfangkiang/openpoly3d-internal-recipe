// Asset: subway_route_map_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding backlit subway transit route map kiosk with recessed glass bay, rear service panel, and optional canopy + intercom pod.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'subway_route_map_board',
  name: 'Subway Route Map Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'wayfinding_display', 'customizable_colorway'],
  sceneTags: ['subway', 'metro', 'transit', 'map', 'signage', 'urban', 'station', 'kiosk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Viewer standing zone directly in front of the subway route map display',
    top_stack: 'Top crown of the map board header or canopy for mounting cameras or status beacons',
    slot_1: 'Front lower brochure tray slot for transit pamphlets or small station props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'tokyo_emerald', 'heritage_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
      step: 0.05
    },
    boardHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    hasCanopyAndIntercom: {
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
      label: 'Metro Blue Station Map',
      values: { colorway: 'metro_blue', accentColor: '', boardWidth: 1.55, boardHeight: 1.15, hasCanopyAndIntercom: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Platform Map',
      values: { colorway: 'tokyo_emerald', accentColor: '', boardWidth: 1.15, boardHeight: 0.90, hasCanopyAndIntercom: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Terminal Network Board',
      values: { colorway: 'heritage_crimson', accentColor: '', boardWidth: 2.05, boardHeight: 1.45, hasCanopyAndIntercom: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Backlit Concourse Map',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', boardWidth: 1.65, boardHeight: 1.20, hasCanopyAndIntercom: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Frame Emerald Map',
      values: { colorway: 'tokyo_emerald', accentColor: '#FF9E2C', boardWidth: 1.85, boardHeight: 1.00, hasCanopyAndIntercom: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'subway_ticket_vending_machine',
    'metro_station_turnstile_gate',
    'platform_departure_led_sign',
    'subway_station_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'tokyo_emerald', 'heritage_crimson'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.15, 2.05, 1.55);
  const boardHeight = clamp(options.boardHeight, 0.90, 1.45, 1.15);
  const hasCanopyAndIntercom = options.hasCanopyAndIntercom !== undefined ? Boolean(options.hasCanopyAndIntercom) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, boardHeight, hasCanopyAndIntercom, nightMode, scale: scaleVal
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
    metro_blue: {
      frame: '#26384E',
      post: '#333D4B',
      trim: '#B8C4D0',
      plinth: '#5B636E',
      rubber: '#2A2F36',
      headerBg: '#1B4F9C',
      accent: '#00E5FF',
      warmLight: '#FFF2CC',
      alert: '#E5484D',
      paperA: '#E8F2FC',
      paperB: '#FFF4D6'
    },
    tokyo_emerald: {
      frame: '#24423A',
      post: '#2F3836',
      trim: '#C2CCC8',
      plinth: '#606864',
      rubber: '#282E2C',
      headerBg: '#1F7A5A',
      accent: '#39E6A8',
      warmLight: '#FFF5D9',
      alert: '#FF6B4A',
      paperA: '#E9FAF3',
      paperB: '#FFF3D1'
    },
    heritage_crimson: {
      frame: '#4A242B',
      post: '#38343A',
      trim: '#D4A85C',
      plinth: '#645D59',
      rubber: '#2D292A',
      headerBg: '#9E2A3B',
      accent: '#FF9E2C',
      warmLight: '#FFE9B8',
      alert: '#FF3B5C',
      paperA: '#FCF0EC',
      paperB: '#F5E9D3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.35;
  const boardW = boardWidth * S;
  const boardH = boardHeight * S;
  const cabinetD = 0.16 * S;
  const frameBorder = 0.068 * S;
  const recessDepth = 0.064 * S;
  const innerW = boardW - frameBorder * 2;
  const innerH = boardH - frameBorder * 2;
  const legClearH = 0.78 * S;
  const plinthH = 0.075 * S;
  const plinthW = 0.24 * S;
  const plinthD = 0.34 * S;
  const postW = 0.088 * S;
  const postD = 0.098 * S;
  const postOffsetX = boardW * 0.5 + postW * 0.5 + 0.042 * S;
  const boardBotY = legClearH;
  const boardCenterY = boardBotY + boardH * 0.5;
  const boardTopY = boardBotY + boardH;
  const headerH = 0.19 * S;
  const headerD = cabinetD * 0.88;
  const postTopY = boardTopY + headerH + 0.08 * S;
  const zFront = cabinetD * 0.5;
  const zRecessBack = zFront - recessDepth;
  const rBolt = 0.011 * S;
  const rConduit = 0.016 * S;
  const rLamp = 0.026 * S;

  const L = strictLayout({
    S, smooth, boardW, boardH, cabinetD, frameBorder, recessDepth,
    innerW, innerH, legClearH, plinthH, plinthW, plinthD,
    postW, postD, postOffsetX, boardBotY, boardCenterY, boardTopY,
    headerH, headerD, postTopY, zFront, zRecessBack,
    rBolt, rConduit, rLamp, hasCanopyAndIntercom
  });

  const matFrame = makeMat('mat_map_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.58,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPost = makeMat('mat_map_post', 'secondary_trim', {
    color: pal.post, roughness: 0.56, metalness: 0.26, hdrMetalness: 0.48,
    weathering: 'subtle'
  });
  const matMetal = makeMat('mat_map_metal', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_map_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_map_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_map_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLedAccent = makeMat('mat_map_led_accent', 'emissive_core', {
    color: accentHex, roughness: 0.18, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matDownlight = makeMat('mat_map_downlight', 'emissive_core', {
    color: pal.warmLight, roughness: 0.16, metalness: 0.08,
    emissive: pal.warmLight, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: pal.warmLight, dayEmissiveIntensity: 0.12,
    nightEmissive: pal.warmLight, nightEmissiveIntensity: 1.45
  });
  const matAlertBtn = makeMat('mat_map_alert_btn', 'emissive_core', {
    color: pal.alert, roughness: 0.20, metalness: 0.10,
    emissive: pal.alert, emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: pal.alert, dayEmissiveIntensity: 0.20,
    nightEmissive: pal.alert, nightEmissiveIntensity: 1.15
  });
  const matPaperA = makeMat('mat_map_paper_a', 'cloth_accent', {
    color: pal.paperA, roughness: 0.76, metalness: 0.01
  });
  const matPaperB = makeMat('mat_map_paper_b', 'cloth_accent', {
    color: pal.paperB, roughness: 0.76, metalness: 0.01
  });

  const matMapDecal = makeCanvasDecal('mat_subway_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F7FB';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#E2E9F2';
    ctx2d.lineWidth = 2;
    for (let gx = 48; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 48; gy < h; gy += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#CBE7F8';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.70);
    ctx2d.bezierCurveTo(w * 0.28, h * 0.62, w * 0.56, h * 0.80, w, h * 0.64);
    ctx2d.lineTo(w, h * 0.74);
    ctx2d.bezierCurveTo(w * 0.56, h * 0.90, w * 0.28, h * 0.72, 0, h * 0.80);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#183354';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('METRO RAPID TRANSIT MAP', 18, 30, w * 0.64);
    ctx2d.fillStyle = '#7CE0FF';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('ZONE 1-3', w - 96, 29, 82);

    const drawRoute = (pts, color, lw) => {
      ctx2d.strokeStyle = color;
      ctx2d.lineWidth = lw;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      ctx2d.beginPath();
      pts.forEach(([px, py], i) => {
        if (i === 0) ctx2d.moveTo(px * w, py * h);
        else ctx2d.lineTo(px * w, py * h);
      });
      ctx2d.stroke();
    };

    drawRoute([[0.08, 0.34], [0.24, 0.34], [0.36, 0.46], [0.64, 0.46], [0.78, 0.34], [0.92, 0.34]], '#E53935', 10);
    drawRoute([[0.18, 0.20], [0.36, 0.46], [0.48, 0.60], [0.62, 0.60], [0.76, 0.78], [0.90, 0.78]], '#1E88E5', 10);
    drawRoute([[0.10, 0.66], [0.28, 0.66], [0.48, 0.46], [0.64, 0.30], [0.84, 0.22]], '#2E9E5B', 9);
    drawRoute([[0.36, 0.26], [0.64, 0.26], [0.72, 0.46], [0.62, 0.68], [0.36, 0.68], [0.28, 0.46], [0.36, 0.26]], '#F4A226', 8);

    const stations = [
      [0.14, 0.34, false], [0.24, 0.34, false], [0.36, 0.46, true], [0.48, 0.46, true],
      [0.64, 0.46, true], [0.78, 0.34, false], [0.88, 0.34, false],
      [0.24, 0.27, false], [0.48, 0.60, true], [0.62, 0.60, true], [0.82, 0.78, false],
      [0.18, 0.66, false], [0.28, 0.66, false], [0.64, 0.28, true], [0.78, 0.24, false],
      [0.36, 0.68, false], [0.28, 0.46, false]
    ];
    for (const [sx, sy, isHub] of stations) {
      ctx2d.beginPath();
      ctx2d.arc(sx * w, sy * h, isHub ? 8.5 : 5.5, 0, Math.PI * 2);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fill();
      ctx2d.lineWidth = isHub ? 3.5 : 2.5;
      ctx2d.strokeStyle = '#182433';
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#E53935';
    ctx2d.beginPath();
    ctx2d.arc(0.48 * w, 0.46 * h, 14, 0, Math.PI * 2);
    ctx2d.strokeStyle = '#E53935';
    ctx2d.lineWidth = 3;
    ctx2d.stroke();
    ctx2d.fillStyle = '#182433';
    ctx2d.font = 'bold 12px sans-serif';
    ctx2d.fillText('CENTRAL HUB', 0.48 * w - 42, 0.46 * h - 18, 96);

    ctx2d.fillStyle = 'rgba(255,255,255,0.94)';
    ctx2d.fillRect(14, h - 54, w - 28, 40);
    ctx2d.strokeStyle = '#C5D1E0';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(14, h - 54, w - 28, 40);

    const legend = [
      ['L1 RED', '#E53935', 26],
      ['L2 BLUE', '#1E88E5', 142],
      ['L3 GREEN', '#2E9E5B', 260],
      ['L4 LOOP', '#F4A226', 386]
    ];
    for (const [lbl, col, lx] of legend) {
      ctx2d.fillStyle = col;
      ctx2d.fillRect(lx, h - 41, 18, 12);
      ctx2d.fillStyle = '#1E293B';
      ctx2d.font = 'bold 12px sans-serif';
      ctx2d.fillText(lbl, lx + 24, h - 31, 82);
    }
  }, {
    width: 512, height: 320, roughness: 0.28, metalness: 0.04, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.58 : 0.14,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.58
  });

  const matHeaderDecal = makeCanvasDecal('mat_subway_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.headerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SUBWAY ROUTE MAP', 24, h * 0.62, w * 0.58);

    const pills = [['1', '#E53935'], ['2', '#1E88E5'], ['3', '#2E9E5B'], ['4', '#F4A226']];
    pills.forEach(([num, col], idx) => {
      const cx = w - 196 + idx * 48;
      const cy = h * 0.50;
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 2.5;
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(num, cx - 6, cy + 7, 22);
    });
  }, {
    width: 512, height: 84, roughness: 0.30, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.42
  });

  const matBadgeDecal = makeCanvasDecal('mat_subway_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.headerBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('M', w * 0.5 - 27, h * 0.5 + 22, 64);
  }, {
    width: 128, height: 128, roughness: 0.24, metalness: 0.14, clipCircle: true
  });

  const matRearNoticeDecal = makeCanvasDecal('mat_subway_rear_notice', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#ECEFF4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#26384E';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('STATION SERVICE & EXIT INFO', 14, 23, w - 28);
    ctx2d.fillStyle = '#2B3440';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.fillText('EXIT A : NORTH PLAZA', 16, 62, w - 32);
    ctx2d.fillText('EXIT B : BUS TERMINAL', 16, 86, w - 32);
    ctx2d.fillText('FIRST TRAIN 05:30 · LAST 00:15', 16, 114, w - 32);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, {
    width: 256, height: 140, roughness: 0.46, metalness: 0.05, transparent: false
  });

  const matIntercomDecal = makeCanvasDecal('mat_intercom_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('NEXT TRAIN', 14, 26, w - 28);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('L1  2 MIN', 14, 58, w - 28);
    ctx2d.fillStyle = '#7CFFCB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('L2  5 MIN', 14, 88, w - 28);
    ctx2d.strokeStyle = '#2E4760';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, {
    width: 192, height: 108, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.78 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.78
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_map_frame) matByName.mat_map_frame.color.set(p.frame);
    if (matByName.mat_map_post) matByName.mat_map_post.color.set(p.post);
    if (matByName.mat_map_metal) matByName.mat_map_metal.color.set(p.trim);
    if (matByName.mat_map_plinth) matByName.mat_map_plinth.color.set(p.plinth);
    if (matByName.mat_map_rubber) matByName.mat_map_rubber.color.set(p.rubber);
    if (matByName.mat_map_paper_a) matByName.mat_map_paper_a.color.set(p.paperA);
    if (matByName.mat_map_paper_b) matByName.mat_map_paper_b.color.set(p.paperB);
    if (matByName.mat_map_led_accent) {
      matByName.mat_map_led_accent.color.set(aHex);
      setDayEmissive(matByName.mat_map_led_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_map_led_accent, aHex, 1.35);
    }
    if (matByName.mat_map_downlight) {
      matByName.mat_map_downlight.color.set(p.warmLight);
      setDayEmissive(matByName.mat_map_downlight, p.warmLight, 0.12);
      setNightEmissive(matByName.mat_map_downlight, p.warmLight, 1.45);
    }
    if (matByName.mat_map_alert_btn) {
      matByName.mat_map_alert_btn.color.set(p.alert);
      setDayEmissive(matByName.mat_map_alert_btn, p.alert, 0.20);
      setNightEmissive(matByName.mat_map_alert_btn, p.alert, 1.15);
    }
    if (matByName.mat_subway_map_decal) {
      setDayEmissive(matByName.mat_subway_map_decal, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_subway_map_decal, '#FFFFFF', 0.58);
    }
    if (matByName.mat_subway_header_decal) {
      setDayEmissive(matByName.mat_subway_header_decal, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_subway_header_decal, '#FFFFFF', 0.42);
    }
    if (matByName.mat_intercom_screen) {
      setDayEmissive(matByName.mat_intercom_screen, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_intercom_screen, '#FFFFFF', 0.78);
    }
  });

  // 1. Primary Structure: Twin Grounded Plinths, Posts & Cross-Rails
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.smooth, 0.94));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048 * S, 0.036 * S, L.postD + 0.048 * S, 0.008 * S, 2, L.smooth));
  const postH = L.postTopY - L.plinthH * 0.5;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.016 * S, 2, L.smooth));
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.034 * S, L.postD + 0.018 * S, 0.010 * S, 2, L.smooth));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, L.postD * 0.72, 0.008 * S, 1, L.smooth));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postOffsetX;

    const plinth = markNamedPart(makeMesh(`post_plinth_${tag}`, plinthGeo, matPlinth));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = makeMesh(`post_collar_${tag}`, collarGeo, matMetal);
    collar.position.set(px, L.plinthH + 0.014 * S, 0);
    animGroup.add(collar);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`plinth_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
        bolt.position.set(px + bx * (L.postW * 0.5 + 0.010 * S), L.plinthH + 0.034 * S, bz * (L.postD * 0.5 + 0.010 * S));
        animGroup.add(bolt);
      }
    }

    const post = markNamedPart(makeMesh(`support_post_${tag}`, postGeo, matPost));
    post.position.set(px, L.plinthH * 0.5 + postH * 0.5, 0);
    animGroup.add(post);

    const cap = makeMesh(`post_cap_${tag}`, postCapGeo, matMetal);
    cap.position.set(px, L.postTopY + 0.010 * S, 0);
    animGroup.add(cap);

    for (const [ci, cy] of [[1, L.boardBotY + L.boardH * 0.22], [2, L.boardBotY + L.boardH * 0.78]]) {
      const clampMesh = makeMesh(`side_clamp_${tag}_${ci}`, clampGeo, matMetal);
      clampMesh.position.set(sx * (L.boardW * 0.5 + 0.022 * S), cy, 0);
      animGroup.add(clampMesh);
    }
  }
  plinthGeo.dispose(); collarGeo.dispose(); postGeo.dispose(); postCapGeo.dispose(); boltGeo.dispose(); clampGeo.dispose();

  const kickRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postOffsetX * 2 - L.postW * 0.6, 0.044 * S, 0.048 * S, 0.010 * S, 2, L.smooth));
  const kickRail = markNamedPart(makeMesh('lower_kick_rail', kickRailGeo, matPost));
  kickRail.position.set(0, 0.24 * S, 0);
  animGroup.add(kickRail);
  kickRailGeo.dispose();

  const rubberBumperGeo = makeRoundedBox(L.boardW * 0.88, 0.028 * S, 0.062 * S, 0.008 * S, 1, L.smooth);
  const rubberBumper = makeMesh('kick_rail_bumper', rubberBumperGeo, matRubber);
  rubberBumper.position.set(0, 0.24 * S, 0);
  animGroup.add(rubberBumper);
  rubberBumperGeo.dispose();

  // 2. Main Recessed Backlit Map Cabinet, Screen Decal & Protective Glass
  const cabinetGeo = makeRecessedPanel(L.boardW, L.boardH, L.cabinetD, L.frameBorder, L.recessDepth, 0.016 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('map_cabinet_housing', cabinetGeo, matFrame));
  cabinetMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const screenGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  const screenPlate = markNamedPart(makeMesh('map_screen_plate', screenGeo, matPost));
  screenPlate.position.set(0, L.boardCenterY, L.zRecessBack + 0.014 * S);
  animGroup.add(screenPlate);
  screenGeo.dispose();

  mountSurfaceDecal('subway_route_map_decal', screenPlate, matMapDecal, [L.innerW * 0.96, L.innerH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.innerW + 0.010 * S, L.innerH + 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const glassPane = markNamedPart(makeMesh('map_glass_pane', glassGeo, matGlass, false));
  glassPane.position.set(0, L.boardCenterY, L.zFront - 0.018 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.086 * S, L.cabinetD + 0.016 * S, 0.012 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTrim = makeMesh(`cabinet_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerTrimGeo, matMetal);
      cTrim.position.set(sx * (L.boardW * 0.5 - 0.032 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.032 * S), 0);
      animGroup.add(cTrim);

      const rv = makeMesh(`cabinet_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
      rv.position.set(sx * (L.boardW * 0.5 - 0.032 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.032 * S), L.zFront + 0.010 * S);
      animGroup.add(rv);
    }
  }
  cornerTrimGeo.dispose(); rivetGeo.dispose();

  // 3. Top Header Marquee, LED Accent Strip & Station Emblem Badge
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.94, L.headerH, L.headerD, 0.016 * S, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('header_marquee_box', headerGeo, matFrame));
  headerMesh.position.set(0, L.boardTopY + L.headerH * 0.5 - 0.012 * S, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  mountSurfaceDecal('header_title_decal', headerMesh, matHeaderDecal, [L.boardW * 0.86, L.headerH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledStripGeo = makeRoundedBox(L.boardW * 0.88, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('header_led_strip', ledStripGeo, matLedAccent, false));
  ledStrip.position.set(0, L.boardTopY + 0.006 * S, L.zFront + 0.004 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const badgeStemGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.065 * S, 8);
  const badgeStem = makeMesh('station_badge_stem', badgeStemGeo, matMetal);
  badgeStem.position.set(0, L.boardTopY + L.headerH + 0.018 * S, 0);
  animGroup.add(badgeStem);
  badgeStemGeo.dispose();

  const badgeDiscGeo = new THREE.CylinderGeometry(0.088 * S, 0.088 * S, 0.028 * S, 18);
  const badgeDisc = markNamedPart(makeMesh('station_badge_disc', badgeDiscGeo, matMetal));
  badgeDisc.rotation.x = Math.PI * 0.5;
  badgeDisc.position.set(0, L.boardTopY + L.headerH + 0.095 * S, 0);
  animGroup.add(badgeDisc);
  badgeDiscGeo.dispose();

  mountSurfaceDecal('station_badge_front', badgeDisc, matBadgeDecal, [0.155 * S, 0.155 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: badgeDisc
  });
  mountSurfaceDecal('station_badge_rear', badgeDisc, matBadgeDecal, [0.155 * S, 0.155 * S], {
    face: '-y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: badgeDisc
  });

  // 4. Lower Brochure Pocket & Front Guide Rail
  const trayW = Math.min(0.46 * S, L.boardW * 0.34);
  const trayH = 0.18 * S;
  const trayD = 0.072 * S;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, trayH * 0.72, 0.008 * S, { upAxis: '+y' });
  const brochureTray = markNamedPart(makeMesh('brochure_pocket_tray', trayGeo, matMetal));
  brochureTray.position.set(-L.boardW * 0.24, L.boardBotY - trayH * 0.5 + 0.014 * S, L.zFront - trayD * 0.25);
  animGroup.add(brochureTray);
  trayGeo.dispose();

  const pamphletGeo = makeRoundedBox(trayW * 0.38, 0.14 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const pamphletA = makeMesh('transit_brochure_1', pamphletGeo, matPaperA);
  pamphletA.position.set(-L.boardW * 0.24 - trayW * 0.20, L.boardBotY - 0.032 * S, L.zFront - trayD * 0.24);
  pamphletA.rotation.set(0.08, 0.04, 0.03);
  animGroup.add(pamphletA);

  const pamphletB = makeMesh('transit_brochure_2', pamphletGeo, matPaperB);
  pamphletB.position.set(-L.boardW * 0.24 + trayW * 0.20, L.boardBotY - 0.036 * S, L.zFront - trayD * 0.22);
  pamphletB.rotation.set(0.06, -0.05, -0.02);
  animGroup.add(pamphletB);
  pamphletGeo.dispose();

  const lowerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.92, 0.034 * S, 0.036 * S, 0.008 * S, 1, L.smooth));
  const lowerBar = makeMesh('lower_shelf_rail', lowerBarGeo, matMetal);
  lowerBar.position.set(0, L.boardBotY - 0.012 * S, L.zFront - 0.028 * S);
  animGroup.add(lowerBar);
  lowerBarGeo.dispose();

  // 5. Back-3/4 Polish: Rear Service Access Panel, Louvers, Notice & Power Conduit
  const rearPanelW = L.boardW * 0.82;
  const rearPanelH = L.boardH * 0.78;
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPanelW, rearPanelH, 0.024 * S, 0.010 * S, 2, L.smooth));
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matPost));
  rearPanel.position.set(0, L.boardCenterY, -L.zFront - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  mountSurfaceDecal('rear_notice_decal', rearPanel, matRearNoticeDecal, [rearPanelW * 0.56, rearPanelH * 0.38], {
    face: '-z',
    offsetUV: [0, rearPanelH * 0.16],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPanelW * 0.42, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matMetal);
    louver.position.set(rearPanelW * 0.16, L.boardCenterY - rearPanelH * 0.14 - li * 0.036 * S, -L.zFront - 0.020 * S);
    louver.rotation.x = 0.22;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.056 * S, 0.010 * S, 2, L.smooth));
  const jBox = markNamedPart(makeMesh('rear_power_junction_box', jBoxGeo, matFrame));
  jBox.position.set(-rearPanelW * 0.30, L.boardCenterY - rearPanelH * 0.24, -L.zFront - 0.034 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const conduitPts = [
    [-rearPanelW * 0.30, L.boardCenterY - rearPanelH * 0.30, -L.zFront - 0.034 * S],
    [-rearPanelW * 0.30, L.boardBotY - 0.12 * S, -L.zFront - 0.034 * S],
    [-L.postOffsetX + 0.04 * S, L.boardBotY - 0.20 * S, -0.02 * S],
    [-L.postOffsetX, L.boardBotY - 0.24 * S, 0]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 16, 8, { profile: 'round', capEnds: true });
  const conduitMesh = makeMesh('rear_power_conduit', conduitGeo, matMetal);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 6. Optional Structure: Overhead Weather Canopy + Side Emergency Intercom & Departure Pod
  let topSocketY = L.boardTopY + L.headerH + 0.18 * S;
  if (L.hasCanopyAndIntercom) {
    const canopyW = L.boardW + L.postW * 2 + 0.16 * S;
    const canopyD = 0.56 * S;
    const canopyY = L.postTopY + 0.028 * S;
    const canopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW, 0.056 * S, canopyD, 0.018 * S, 2, L.smooth, 0.96));
    const canopyMesh = markNamedPart(makeMesh('overhead_weather_canopy', canopyGeo, matFrame));
    canopyMesh.position.set(0, canopyY, 0.12 * S);
    canopyMesh.rotation.x = -0.06;
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const canopyTrimGeo = makeRoundedBox(canopyW + 0.014 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, L.smooth);
    const canopyTrim = makeMesh('canopy_front_fascia', canopyTrimGeo, matMetal);
    canopyTrim.position.set(0, canopyY - 0.016 * S, 0.12 * S + canopyD * 0.5 - 0.006 * S);
    animGroup.add(canopyTrim);
    canopyTrimGeo.dispose();

    const lampHousingGeo = new THREE.CylinderGeometry(L.rLamp * 1.25, L.rLamp * 1.05, 0.032 * S, 12);
    const lampLensGeo = new THREE.CylinderGeometry(L.rLamp * 0.88, L.rLamp * 0.88, 0.014 * S, 12);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.boardW * 0.28);

      makeStrutBetween(
        `canopy_brace_${tag}`,
        [sx * L.postOffsetX, L.boardTopY + 0.04 * S, 0.02 * S],
        [sx * L.postOffsetX, canopyY - 0.01 * S, 0.30 * S],
        [0.015 * S, 0.015 * S],
        matMetal,
        { embed: 0.020 * S, parent: animGroup }
      );

      const lampPod = makeMesh(`canopy_downlight_pod_${tag}`, lampHousingGeo, matPost);
      lampPod.position.set(lx, canopyY - 0.028 * S, 0.24 * S);
      animGroup.add(lampPod);

      const lampLens = makeMesh(`canopy_downlight_lens_${tag}`, lampLensGeo, matDownlight, false);
      lampLens.position.set(lx, canopyY - 0.042 * S, 0.24 * S);
      animGroup.add(lampLens);
    }
    lampHousingGeo.dispose(); lampLensGeo.dispose();

    // Macro Asymmetry: Side Emergency Intercom & Live Departure Pod on +X Post
    const podW = 0.22 * S;
    const podH = 0.42 * S;
    const podD = 0.11 * S;
    const podX = L.postOffsetX + L.postW * 0.5 + podW * 0.5 - 0.012 * S;
    const podY = L.boardBotY + 0.36 * S;
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(podW, podH, podD, 0.016 * S, 2, L.smooth));
    const intercomPod = markNamedPart(makeMesh('side_intercom_pod', podGeo, matFrame));
    intercomPod.position.set(podX, podY, 0.01 * S);
    animGroup.add(intercomPod);
    podGeo.dispose();

    mountSurfaceDecal('intercom_departure_decal', intercomPod, matIntercomDecal, [podW * 0.80, podH * 0.34], {
      face: '+z',
      offsetUV: [0, podH * 0.24],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const speakerGeo = makeRoundedBox(podW * 0.66, 0.075 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    const speakerMesh = makeMesh('intercom_speaker_grille', speakerGeo, matRubber);
    speakerMesh.position.set(podX, podY - 0.032 * S, 0.01 * S + podD * 0.5 + 0.002 * S);
    animGroup.add(speakerMesh);
    speakerGeo.dispose();

    const btnCollarGeo = new THREE.CylinderGeometry(0.028 * S, 0.032 * S, 0.018 * S, 12);
    const btnCollar = makeMesh('intercom_btn_collar', btnCollarGeo, matMetal);
    btnCollar.rotation.x = Math.PI * 0.5;
    btnCollar.position.set(podX, podY - 0.135 * S, 0.01 * S + podD * 0.5 + 0.006 * S);
    animGroup.add(btnCollar);
    btnCollarGeo.dispose();

    const btnGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.016 * S, 12);
    const alertBtn = markNamedPart(makeMesh('intercom_help_button', btnGeo, matAlertBtn, false));
    alertBtn.rotation.x = Math.PI * 0.5;
    alertBtn.position.set(podX, podY - 0.135 * S, 0.01 * S + podD * 0.5 + 0.014 * S);
    animGroup.add(alertBtn);
    btnGeo.dispose();

    topSocketY = canopyY + 0.032 * S;
  }

  // 7. Sockets & Physics Collider
  addSocket('front_entry', animGroup, [0, 0, L.zFront + 0.68 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.boardW * 0.24, L.boardBotY - 0.02 * S, L.zFront - 0.018 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_subway_map_board',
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