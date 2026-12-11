// Asset: click_wheel_mp3_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'click_wheel_mp3_player',
  name: 'Click Wheel MP3 Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retro_tech_prop', 'interactive_dial', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'mp3', 'music_player', 'click_wheel', 'audio', 'gadget', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top edge 3.5mm headphone jack and remote accessory mount',
    slot_1: 'Bottom 30-pin dock connector or rear audio line-out slot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_snow',
      options: ['classic_snow', 'stealth_obsidian', 'y2k_tangerine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.14,
      min: 0.10,
      max: 0.20,
      step: 0.02
    },
    hasChargingDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHeadphonePlug: {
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
      label: 'Classic Snow Docked',
      values: { colorway: 'classic_snow', accentColor: '', bodyThickness: 0.14, hasChargingDock: true, hasHeadphonePlug: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Pocket Obsidian',
      values: { colorway: 'stealth_obsidian', accentColor: '', bodyThickness: 0.10, hasChargingDock: false, hasHeadphonePlug: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Y2K Studio Set',
      values: { colorway: 'y2k_tangerine', accentColor: '', bodyThickness: 0.20, hasChargingDock: true, hasHeadphonePlug: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Backlit Dock',
      values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', bodyThickness: 0.14, hasChargingDock: true, hasHeadphonePlug: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tangerine Portable',
      values: { colorway: 'y2k_tangerine', accentColor: '#FF9E2C', bodyThickness: 0.16, hasChargingDock: false, hasHeadphonePlug: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_cassette_walkman',
    'desktop_crt_monitor',
    'portable_cd_discman',
    'vintage_boombox_stereo'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_snow', 'stealth_obsidian', 'y2k_tangerine'], 'classic_snow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyThickness = clamp(options.bodyThickness, 0.10, 0.20, 0.14);
  const hasChargingDock = options.hasChargingDock !== undefined ? Boolean(options.hasChargingDock) : true;
  const hasHeadphonePlug = options.hasHeadphonePlug !== undefined ? Boolean(options.hasHeadphonePlug) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyThickness, hasChargingDock, hasHeadphonePlug, nightMode, scale: scaleVal
  });

  const PALETTES = {
    classic_snow: {
      front: '#F4F5F7',
      chrome: '#CBD4DE',
      wheel: '#DCE2E8',
      dock: '#E8EBF0',
      rubber: '#343A44',
      glow: '#00D4FF',
      holdAccent: '#FF6B35',
      uiBg: '#101828',
      uiText: '#F8FAFC',
      wheelInk: '#56606E'
    },
    stealth_obsidian: {
      front: '#232832',
      chrome: '#768090',
      wheel: '#323846',
      dock: '#2B313D',
      rubber: '#191D24',
      glow: '#00E5FF',
      holdAccent: '#FF4D4F',
      uiBg: '#0B1018',
      uiText: '#E6F1FF',
      wheelInk: '#CBD4DE'
    },
    y2k_tangerine: {
      front: '#F07838',
      chrome: '#D4DCE4',
      wheel: '#F7EFE6',
      dock: '#F0ECE6',
      rubber: '#3A3634',
      glow: '#FFB02E',
      holdAccent: '#2F6FD6',
      uiBg: '#1A1614',
      uiText: '#FFF8F0',
      wheelInk: '#6E5A4F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_snow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const bodyW = 0.56 * S;
  const bodyH = 0.92 * S;
  const bodyD = bodyThickness * S;
  const frontZ = bodyD * 0.50;
  const rearZ = -bodyD * 0.50;
  const screenW = bodyW * 0.78;
  const screenH = bodyH * 0.36;
  const screenY = bodyH * 0.245;
  const rWheel = 0.205 * S;
  const rCenter = 0.072 * S;
  const wheelY = -bodyH * 0.215;
  const jackX = 0.135 * S;
  const holdX = -0.145 * S;
  const footH = 0.014 * S;
  const dockW = 0.74 * S;
  const dockH = 0.15 * S;
  const dockD = 0.44 * S;
  const playerTiltX = hasChargingDock ? -0.14 : 0.0;
  const playerY = hasChargingDock ? (dockH * 0.78 + bodyH * 0.5 * Math.cos(playerTiltX)) : (footH + bodyH * 0.5);
  const playerZ = hasChargingDock ? 0.015 * S : 0.0;
  const plugTipLocalY = bodyH * 0.5 + 0.068 * S;
  const rCord = 0.0085 * S;
  const rEarbud = 0.028 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, frontZ, rearZ,
    screenW, screenH, screenY, rWheel, rCenter, wheelY,
    jackX, holdX, footH, dockW, dockH, dockD,
    playerTiltX, playerY, playerZ, plugTipLocalY, rCord, rEarbud,
    hasChargingDock, hasHeadphonePlug
  });

  const matFront = makeMat('mat_mp3_front', 'primary_surface', {
    color: pal.front, roughness: 0.26, metalness: 0.06, hdrClearcoat: 0.80, hdrClearcoatRoughness: 0.12
  });
  const matChrome = makeMat('mat_mp3_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matWheel = makeMat('mat_mp3_wheel', 'secondary_trim', {
    color: pal.wheel, roughness: 0.74, metalness: 0.02, microKind: 'rubber'
  });
  const matDock = makeMat('mat_mp3_dock', 'primary_surface', {
    color: pal.dock, roughness: 0.46, metalness: 0.04, hdrClearcoat: 0.35
  });
  const matRubber = makeMat('mat_mp3_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matHoldAccent = makeMat('mat_mp3_hold_accent', 'cloth_accent', {
    color: pal.holdAccent, roughness: 0.44, metalness: 0.04
  });
  const matGlass = makeMat('mat_mp3_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matGlow = makeMat('mat_mp3_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_mp3_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.uiBg;
    ctx2d.fillRect(0, 0, w, h);

    const barH = Math.round(h * 0.16);
    const barGrad = ctx2d.createLinearGradient(0, 0, 0, barH);
    barGrad.addColorStop(0, '#3B485E');
    barGrad.addColorStop(1, '#1E2738');
    ctx2d.fillStyle = barGrad;
    ctx2d.fillRect(0, 0, w, barH);

    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(22, barH * 0.28);
    ctx2d.lineTo(40, barH * 0.50);
    ctx2d.lineTo(22, barH * 0.72);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('Now Playing', w * 0.50, barH * 0.52, w * 0.56);

    ctx2d.strokeStyle = '#D0D8E4';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w - 72, barH * 0.28, 46, barH * 0.44);
    ctx2d.fillStyle = '#4ADE80';
    ctx2d.fillRect(w - 68, barH * 0.34, 34, barH * 0.32);
    ctx2d.fillStyle = '#D0D8E4';
    ctx2d.fillRect(w - 24, barH * 0.40, 6, barH * 0.20);

    const artX = 28;
    const artY = barH + 26;
    const artSize = Math.round(h * 0.46);
    const artGrad = ctx2d.createLinearGradient(artX, artY, artX + artSize, artY + artSize);
    artGrad.addColorStop(0, '#FF6B35');
    artGrad.addColorStop(0.55, '#C93B4B');
    artGrad.addColorStop(1, '#2F6FD6');
    ctx2d.fillStyle = artGrad;
    ctx2d.fillRect(artX, artY, artSize, artSize);

    ctx2d.fillStyle = '#181E2A';
    ctx2d.beginPath();
    ctx2d.arc(artX + artSize * 0.5, artY + artSize * 0.5, artSize * 0.34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(artX + artSize * 0.5, artY + artSize * 0.5, artSize * 0.13, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(artX, artY, artSize, artSize);

    const tx = artX + artSize + 24;
    const tw = w - tx - 24;
    ctx2d.textAlign = 'left';
    ctx2d.fillStyle = pal.uiText;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('Midnight Drive', tx, artY + 34, tw);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('Retro Wave', tx, artY + 78, tw);
    ctx2d.fillStyle = '#64748B';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('Analog 2004', tx, artY + 114, tw);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('3 of 12  •  320 kbps', tx, artY + 154, tw);

    const progX = 28;
    const progY = h - 54;
    const progW = w - 56;
    const progH = 14;
    ctx2d.fillStyle = '#253042';
    ctx2d.fillRect(progX, progY, progW, progH);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(progX, progY, progW * 0.58, progH);

    const headX = progX + progW * 0.58;
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.moveTo(headX, progY - 5);
    ctx2d.lineTo(headX + 10, progY + progH * 0.5);
    ctx2d.lineTo(headX, progY + progH + 5);
    ctx2d.lineTo(headX - 10, progY + progH * 0.5);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('02:14', progX, progY + 34, 90);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('-01:38', progX + progW, progY + 34, 90);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.16, metalness: 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matWheelDecal = makeCanvasDecal('mat_mp3_wheel_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(100,112,128,0.22)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.21, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.wheelInk;
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MENU', cx, h * 0.16, w * 0.36);

    const drawTri = (x, y, dir, sz) => {
      ctx2d.beginPath();
      ctx2d.moveTo(x - dir * sz * 0.5, y - sz * 0.55);
      ctx2d.lineTo(x + dir * sz * 0.55, y);
      ctx2d.lineTo(x - dir * sz * 0.5, y + sz * 0.55);
      ctx2d.closePath();
      ctx2d.fill();
    };

    drawTri(w * 0.145, cy, -1, 22);
    drawTri(w * 0.185, cy, -1, 22);
    ctx2d.fillRect(w * 0.115, cy - 12, 5, 24);

    drawTri(w * 0.815, cy, 1, 22);
    drawTri(w * 0.855, cy, 1, 22);
    ctx2d.fillRect(w * 0.880, cy - 12, 5, 24);

    drawTri(cx - 16, h * 0.84, 1, 22);
    ctx2d.fillRect(cx + 6, h * 0.84 - 11, 7, 22);
    ctx2d.fillRect(cx + 18, h * 0.84 - 11, 7, 22);
  }, { width: 512, height: 512, clipCircle: true, transparent: true, roughness: 0.72, metalness: 0.02 });

  const matRearDecal = makeCanvasDecal('mat_mp3_rear_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 50, 62, 0.72)';
    ctx2d.strokeStyle = 'rgba(42, 50, 62, 0.68)';

    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.28, 46, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.46, h * 0.30, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillRect(w * 0.46 + 8, h * 0.21, 7, 36);
    ctx2d.fillRect(w * 0.46 + 8, h * 0.21, 24, 9);

    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY', w * 0.5, h * 0.50, w * 0.76);

    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.35, h * 0.58, w * 0.30, 42);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('40GB', w * 0.5, h * 0.58 + 21, w * 0.26);

    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('Designed for Digital Audio  •  Model A1059', w * 0.5, h * 0.78, w * 0.84);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('FC   CE   5V DC', w * 0.5, h * 0.87, w * 0.70);
  }, { width: 512, height: 384, transparent: true, roughness: 0.26, metalness: 0.48 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_snow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mp3_front) matByName.mat_mp3_front.color.set(p.front);
    if (matByName.mat_mp3_chrome) matByName.mat_mp3_chrome.color.set(p.chrome);
    if (matByName.mat_mp3_wheel) matByName.mat_mp3_wheel.color.set(p.wheel);
    if (matByName.mat_mp3_dock) matByName.mat_mp3_dock.color.set(p.dock);
    if (matByName.mat_mp3_rubber) matByName.mat_mp3_rubber.color.set(p.rubber);
    if (matByName.mat_mp3_hold_accent) matByName.mat_mp3_hold_accent.color.set(p.holdAccent);
    if (matByName.mat_mp3_glow) {
      matByName.mat_mp3_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mp3_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_mp3_glow, gHex, 1.45);
    }
    if (matByName.mat_mp3_lcd_decal) {
      setDayEmissive(matByName.mat_mp3_lcd_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_mp3_lcd_decal, gHex, 1.15);
    }
  });

  const playerGroup = makeGroup('mp3_player_assembly');
  playerGroup.position.set(0, L.playerY, L.playerZ);
  playerGroup.rotation.x = L.playerTiltX;
  animGroup.add(playerGroup);

  const rearShellGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD * 0.62, 0.062 * S, 3, roleProfile.smoothness);
  const rearShell = markNamedPart(makeMesh('mp3_rear_shell', rearShellGeo, matChrome));
  rearShell.position.set(0, 0, -L.bodyD * 0.19);
  playerGroup.add(rearShell);
  rearShellGeo.dispose();

  const gasketGeo = makeRoundedBox(L.bodyW * 0.985, L.bodyH * 0.985, 0.016 * S, 0.058 * S, 2, 2.5);
  const midGasket = makeMesh('mp3_mid_gasket', gasketGeo, matRubber);
  midGasket.position.set(0, 0, L.bodyD * 0.04);
  playerGroup.add(midGasket);
  gasketGeo.dispose();

  const frontGeo = makeRoundedBox(L.bodyW * 0.955, L.bodyH * 0.960, L.bodyD * 0.46, 0.052 * S, 3, 2.6);
  const frontFaceplate = markNamedPart(makeMesh('mp3_front_faceplate', frontGeo, matFront));
  frontFaceplate.position.set(0, 0, L.bodyD * 0.27);
  playerGroup.add(frontFaceplate);
  frontGeo.dispose();

  mountSurfaceDecal('mp3_rear_engraving', rearShell, matRearDecal, [L.bodyW * 0.72, L.bodyH * 0.56], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: playerGroup
  });

  const rearBumperGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`mp3_rear_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearBumperGeo, matRubber);
      bumper.scale.set(1.0, 1.0, 0.45);
      bumper.position.set(sx * (L.bodyW * 0.36), sy * (L.bodyH * 0.39), L.rearZ - 0.002 * S);
      playerGroup.add(bumper);
    }
  }
  rearBumperGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(L.screenW, L.screenH, 0.028 * S, 0.020 * S, 0.016 * S, 0.005 * S);
  const screenBezel = markNamedPart(makeMesh('mp3_screen_bezel', screenBezelGeo, matRubber));
  screenBezel.position.set(0, L.screenY, L.frontZ - 0.005 * S);
  playerGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const lcdBackGeo = makeRoundedBox(L.screenW - 0.044 * S, L.screenH - 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const lcdBacking = makeMesh('mp3_lcd_backing', lcdBackGeo, matRubber);
  lcdBacking.position.set(0, L.screenY, L.frontZ + 0.002 * S);
  playerGroup.add(lcdBacking);
  lcdBackGeo.dispose();

  mountSurfaceDecal('mp3_lcd_ui', lcdBacking, matLcdDecal, [L.screenW - 0.050 * S, L.screenH - 0.050 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: playerGroup
  });

  const glassGeo = makeRoundedBox(L.screenW - 0.038 * S, L.screenH - 0.038 * S, 0.006 * S, 0.004 * S, 1, 2.2);
  const screenGlass = markNamedPart(makeMesh('mp3_screen_glass', glassGeo, matGlass, false));
  screenGlass.position.set(0, L.screenY, L.frontZ + 0.016 * S);
  playerGroup.add(screenGlass);
  glassGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.screenW * 0.36, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const lcdLedBar = makeMesh('mp3_lcd_led_bar', ledBarGeo, matGlow, false);
  lcdLedBar.position.set(0, L.screenY + L.screenH * 0.5 + 0.014 * S, L.frontZ + 0.003 * S);
  playerGroup.add(lcdLedBar);
  ledBarGeo.dispose();

  const wheelBezelGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rWheel + 0.016 * S, -0.008 * S],
    [L.rWheel + 0.016 * S, 0.004 * S],
    [L.rWheel + 0.006 * S, 0.009 * S],
    [0, 0.009 * S]
  ], 32);
  const wheelBezel = markNamedPart(makeMesh('mp3_wheel_bezel', wheelBezelGeo, matChrome));
  wheelBezel.rotation.x = Math.PI * 0.5;
  wheelBezel.position.set(0, L.wheelY, L.frontZ);
  playerGroup.add(wheelBezel);
  wheelBezelGeo.dispose();

  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_dial_pivot', playerGroup, [0, L.wheelY, L.frontZ + 0.008 * S], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const wheelDiscGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rWheel, -0.006 * S],
    [L.rWheel, 0.005 * S],
    [L.rWheel - 0.008 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 36);
  const wheelMesh = markNamedPart(makeMesh('mp3_click_wheel', wheelDiscGeo, matWheel));
  wheelMesh.rotation.x = Math.PI * 0.5;
  wheelPivot.add(wheelMesh);
  wheelDiscGeo.dispose();

  mountSurfaceDecal('mp3_wheel_labels', wheelMesh, matWheelDecal, [L.rWheel * 1.82, L.rWheel * 1.82], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: wheelPivot
  });

  const centerRingGeo = new THREE.TorusGeometry(L.rCenter + 0.004 * S, 0.0045 * S, 8, 24);
  const centerRing = makeMesh('mp3_select_ring', centerRingGeo, matChrome);
  centerRing.position.set(0, 0, 0.012 * S);
  wheelPivot.add(centerRing);
  centerRingGeo.dispose();

  const centerBtnGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rCenter, -0.004 * S],
    [L.rCenter, 0.012 * S],
    [L.rCenter * 0.85, 0.017 * S],
    [0, 0.015 * S]
  ], 24);
  const centerBtn = markNamedPart(makeMesh('mp3_select_button', centerBtnGeo, matFront));
  centerBtn.rotation.x = Math.PI * 0.5;
  wheelPivot.add(centerBtn);
  centerBtnGeo.dispose();

  const holdSlotGeo = makeRecessedPanel(0.118 * S, 0.022 * S, 0.044 * S, 0.010 * S, 0.012 * S, 0.003 * S, { upAxis: '+y' });
  const holdSlot = markNamedPart(makeMesh('mp3_hold_slot', holdSlotGeo, matRubber));
  holdSlot.position.set(L.holdX, L.bodyH * 0.5 - 0.005 * S, 0);
  playerGroup.add(holdSlot);
  holdSlotGeo.dispose();

  const holdOrangeGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.020 * S, 0.002 * S, 1, 2.2);
  const holdOrange = makeMesh('mp3_hold_indicator', holdOrangeGeo, matHoldAccent);
  holdOrange.position.set(L.holdX - 0.026 * S, L.bodyH * 0.5 + 0.001 * S, 0);
  playerGroup.add(holdOrange);
  holdOrangeGeo.dispose();

  const holdPivot = markNamedPart(mountPivotAtLocal('hold_switch_pivot', playerGroup, [L.holdX + 0.018 * S, L.bodyH * 0.5 + 0.007 * S, 0], {
    role: 'hold_switch',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-0.038 * S, 0.010 * S] }
  }));
  const holdSliderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.026 * S, 0.004 * S, 1, 2.5));
  holdPivot.add(makeMesh('mp3_hold_slider', holdSliderGeo, matChrome));
  holdSliderGeo.dispose();

  const ridgeGeo = makeRoundedBox(0.005 * S, 0.005 * S, 0.020 * S, 0.0015 * S, 1, 2.2);
  for (const [ri, rx] of [[1, -0.012 * S], [2, 0], [3, 0.012 * S]]) {
    const ridge = makeMesh(`mp3_hold_ridge_${ri}`, ridgeGeo, matRubber);
    ridge.position.set(rx, 0.010 * S, 0);
    holdPivot.add(ridge);
  }
  ridgeGeo.dispose();

  const jackCollarGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.028 * S, -0.010 * S],
    [0.028 * S, 0.008 * S],
    [0.022 * S, 0.013 * S],
    [0, 0.013 * S]
  ], 18);
  const jackCollar = markNamedPart(makeMesh('mp3_audio_jack_ring', jackCollarGeo, matChrome));
  jackCollar.position.set(L.jackX, L.bodyH * 0.5 - 0.002 * S, 0);
  playerGroup.add(jackCollar);
  jackCollarGeo.dispose();

  const jackBoreGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.014 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  const jackBore = makeMesh('mp3_audio_jack_bore', jackBoreGeo, matRubber);
  jackBore.position.set(L.jackX, L.bodyH * 0.5 + 0.007 * S, 0);
  playerGroup.add(jackBore);
  jackBoreGeo.dispose();

  const remotePortGeo = makeRoundedBox(0.052 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  const remotePort = makeMesh('mp3_remote_port', remotePortGeo, matRubber);
  remotePort.position.set(0.042 * S, L.bodyH * 0.5 - 0.002 * S, 0);
  playerGroup.add(remotePort);
  remotePortGeo.dispose();

  const dockPortGeo = makeRoundedBox(0.18 * S, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.2);
  const dockPort = makeMesh('mp3_bottom_dock_port', dockPortGeo, matRubber);
  dockPort.position.set(0, -L.bodyH * 0.5 + 0.002 * S, 0);
  playerGroup.add(dockPort);
  dockPortGeo.dispose();

  if (L.hasChargingDock) {
    const padGeo = makeRoundedBox(L.dockW * 0.94, 0.016 * S, L.dockD * 0.92, 0.010 * S, 2, 2.4);
    const dockPad = makeMesh('mp3_dock_rubber_pad', padGeo, matRubber);
    dockPad.position.set(0, 0.008 * S, 0);
    animGroup.add(dockPad);
    padGeo.dispose();

    const dockGeo = makeRoundedBox(L.dockW, L.dockH, L.dockD, 0.038 * S, 3, 2.5, 0.88);
    const dockBase = markNamedPart(makeMesh('mp3_dock_base', dockGeo, matDock));
    dockBase.position.set(0, 0.012 * S + L.dockH * 0.5, 0);
    animGroup.add(dockBase);
    dockGeo.dispose();

    const cradleGeo = makeRecessedPanel(L.bodyW + 0.044 * S, 0.056 * S, L.bodyD + 0.052 * S, 0.018 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' });
    const dockCradle = markNamedPart(makeMesh('mp3_dock_cradle', cradleGeo, matRubber));
    dockCradle.position.set(0, 0.012 * S + L.dockH - 0.016 * S, 0.012 * S);
    animGroup.add(dockCradle);
    cradleGeo.dispose();

    const irWindowGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.018 * S, 0.012 * S, 2, 2.4);
    const irWindow = markNamedPart(makeMesh('mp3_dock_ir_window', irWindowGeo, matRubber));
    mountOnBounds(irWindow, dockBase, '+z', 0.008 * S, [0, -0.008 * S, 0], animGroup);
    irWindowGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const dockLed = makeMesh('mp3_dock_status_led', ledGeo, matGlow, false);
    dockLed.position.set(0.088 * S, 0.012 * S + L.dockH * 0.44, L.dockD * 0.472);
    animGroup.add(dockLed);
    ledGeo.dispose();

    const rearLineOutGeo = makeLatheProfile([
      [0, -0.008 * S],
      [0.018 * S, -0.008 * S],
      [0.018 * S, 0.010 * S],
      [0, 0.010 * S]
    ], 14);
    const rearLineOut = makeMesh('mp3_dock_line_out', rearLineOutGeo, matChrome);
    rearLineOut.rotation.x = -Math.PI * 0.5;
    rearLineOut.position.set(-0.14 * S, 0.012 * S + L.dockH * 0.42, -L.dockD * 0.465);
    animGroup.add(rearLineOut);
    rearLineOutGeo.dispose();

    const rearSyncGeo = makeRoundedBox(0.16 * S, 0.028 * S, 0.020 * S, 0.005 * S, 1, 2.2);
    const rearSync = makeMesh('mp3_dock_sync_port', rearSyncGeo, matRubber);
    rearSync.position.set(0.06 * S, 0.012 * S + L.dockH * 0.42, -L.dockD * 0.465);
    animGroup.add(rearSync);
    rearSyncGeo.dispose();
  } else {
    const bFootGeo = makeRoundedBox(0.12 * S, L.footH, L.bodyD * 0.68, 0.005 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      const bFoot = makeMesh(`mp3_stand_foot_${sx > 0 ? 'l' : 'r'}`, bFootGeo, matRubber);
      bFoot.position.set(sx * (L.bodyW * 0.28), L.footH * 0.5, 0);
      animGroup.add(bFoot);
    }
    bFootGeo.dispose();
  }

  if (L.hasHeadphonePlug) {
    const plugGeo = makeLatheProfile([
      [0, -0.012 * S],
      [0.013 * S, -0.012 * S],
      [0.013 * S, 0.004 * S],
      [0.022 * S, 0.008 * S],
      [0.022 * S, 0.044 * S],
      [0.015 * S, 0.052 * S],
      [0.012 * S, 0.072 * S],
      [0, 0.072 * S]
    ], 16);
    const plugMesh = markNamedPart(makeMesh('mp3_audio_plug', plugGeo, matDock));
    plugMesh.position.set(L.jackX, L.bodyH * 0.5 + 0.004 * S, 0);
    playerGroup.add(plugMesh);
    plugGeo.dispose();

    const plugRingGeo = new THREE.TorusGeometry(0.022 * S, 0.003 * S, 6, 16);
    const plugRing = makeMesh('mp3_audio_plug_collar', plugRingGeo, matChrome);
    plugRing.rotation.x = Math.PI * 0.5;
    plugRing.position.set(L.jackX, L.bodyH * 0.5 + 0.014 * S, 0);
    playerGroup.add(plugRing);
    plugRingGeo.dispose();

    const tipWorldY = L.playerY + L.plugTipLocalY * Math.cos(L.playerTiltX);
    const tipWorldZ = L.playerZ + L.plugTipLocalY * Math.sin(L.playerTiltX);
    const outX = L.hasChargingDock ? (L.dockW * 0.5 + 0.14 * S) : (L.bodyW * 0.5 + 0.15 * S);
    const splitPos = [outX + 0.03 * S, 0.014 * S, 0.11 * S];

    const cordPts = [
      [L.jackX, tipWorldY - 0.006 * S, tipWorldZ],
      [L.jackX + 0.08 * S, tipWorldY + 0.06 * S, tipWorldZ - 0.03 * S],
      [outX + 0.04 * S, tipWorldY * 0.62, tipWorldZ - 0.05 * S],
      [outX + 0.06 * S, 0.16 * S, 0.01 * S],
      [outX + 0.02 * S, 0.018 * S, 0.05 * S],
      splitPos
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 28, 8);
    const cordMesh = markNamedPart(makeMesh('mp3_headphone_cord', cordGeo, matDock));
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const splitterGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.034 * S, 0.006 * S, 1, 2.4);
    const splitter = makeMesh('mp3_cord_splitter', splitterGeo, matChrome);
    splitter.position.set(splitPos[0], splitPos[1] + 0.004 * S, splitPos[2]);
    animGroup.add(splitter);
    splitterGeo.dispose();

    const budGeo = makeLatheProfile([
      [0, -0.014 * S],
      [L.rEarbud * 0.62, -0.014 * S],
      [L.rEarbud, 0.002 * S],
      [L.rEarbud * 0.92, 0.016 * S],
      [0, 0.018 * S]
    ], 16);
    const grilleGeo = makeLatheProfile([
      [0, 0.014 * S],
      [L.rEarbud * 0.72, 0.014 * S],
      [L.rEarbud * 0.72, 0.019 * S],
      [0, 0.019 * S]
    ], 14);
    const stemGeo = makeRoundedBox(0.012 * S, 0.038 * S, 0.012 * S, 0.004 * S, 1, 2.2);

    const budConfigs = [
      { tag: 'l', end: [outX - 0.04 * S, 0.026 * S, 0.25 * S], mid: [outX - 0.02 * S, 0.014 * S, 0.19 * S], rotY: -0.45 },
      { tag: 'r', end: [outX + 0.09 * S, 0.026 * S, 0.23 * S], mid: [outX + 0.08 * S, 0.014 * S, 0.17 * S], rotY: 0.62 }
    ];
    for (const bc of budConfigs) {
      const branchGeo = makeTaperedTube([splitPos, bc.mid, [bc.end[0], 0.016 * S, bc.end[2]]], L.rCord * 0.80, 12, 6);
      animGroup.add(makeMesh(`mp3_earbud_cord_${bc.tag}`, branchGeo, matDock));
      branchGeo.dispose();

      const budGroup = makeGroup(`mp3_earbud_group_${bc.tag}`);
      budGroup.position.set(bc.end[0], bc.end[1], bc.end[2]);
      budGroup.rotation.set(0.28, bc.rotY, 0.18);
      budGroup.add(markNamedPart(makeMesh(`mp3_earbud_${bc.tag}`, budGeo, matDock)));
      budGroup.add(makeMesh(`mp3_earbud_grille_${bc.tag}`, grilleGeo, matRubber));
      const stem = makeMesh(`mp3_earbud_stem_${bc.tag}`, stemGeo, matChrome);
      stem.position.set(0, -0.018 * S, -0.012 * S);
      stem.rotation.x = 0.65;
      budGroup.add(stem);
      animGroup.add(budGroup);
    }
    budGeo.dispose();
    grilleGeo.dispose();
    stemGeo.dispose();
  }

  addSocket('top_stack', playerGroup, [L.jackX, L.bodyH * 0.5 + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hasChargingDock ? (0.012 * S + L.dockH * 0.42) : 0.02 * S, L.hasChargingDock ? -L.dockD * 0.48 : 0], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_mp3_player_main',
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