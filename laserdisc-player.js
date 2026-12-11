// Asset: laserdisc_player | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic 1990s flagship LaserDisc hi-fi deck with motorized 12-inch prismatic disc tray, glowing VFD, jog dial & rear AV bay.

export const meta = {
  id: 'laserdisc_player',
  name: 'Retro LaserDisc Player',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['retro', 'laserdisc', 'hifi', 'audio_video', 'electronics', '90s', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the sliding disc tray cradle for 12-inch LaserDiscs or small pickups',
    top_stack: 'Top center of the brushed-metal chassis for stacking hi-fi components or media sleeves'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_hifi',
      options: ['obsidian_hifi', 'champagne_gold', 'titanium_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.52,
      max: 0.74,
      step: 0.02
    },
    deckEdition: {
      type: 'select',
      group: 'structure',
      default: 'flagship_wood',
      options: ['flagship_wood', 'rackmount_pro', 'minimal_deck']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Flagship Rosewood Deck',
      values: { colorway: 'obsidian_hifi', accentColor: '', chassisWidth: 0.62, deckEdition: 'flagship_wood', openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Consumer Deck',
      values: { colorway: 'titanium_studio', accentColor: '', chassisWidth: 0.52, deckEdition: 'minimal_deck', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Champagne Reference',
      values: { colorway: 'champagne_gold', accentColor: '', chassisWidth: 0.74, deckEdition: 'flagship_wood', openAmount: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Studio Rack Night Play',
      values: { colorway: 'obsidian_hifi', accentColor: '#00E5FF', chassisWidth: 0.64, deckEdition: 'rackmount_pro', openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Titanium Broadcast Rack',
      values: { colorway: 'titanium_studio', accentColor: '#FF9E2C', chassisWidth: 0.68, deckEdition: 'rackmount_pro', openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'crt_studio_monitor',
    'vhs_cassette_deck',
    'laserdisc_sleeve_stack',
    'retro_hifi_amplifier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_hifi', 'champagne_gold', 'titanium_studio'], 'obsidian_hifi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.52, 0.74, 0.62);
  const deckEdition = pick(options.deckEdition, ['flagship_wood', 'rackmount_pro', 'minimal_deck'], 'flagship_wood');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, deckEdition, openAmount, nightMode, scale: scaleVal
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
    obsidian_hifi: {
      chassis: '#2C313A',
      faceplate: '#232730',
      trim: '#181B22',
      wood: '#7A3E24',
      metal: '#D4A857',
      disc: '#CFDCE8',
      label: '#C93B4B',
      vfd: '#00E5FF',
      led: '#FF9E2C'
    },
    champagne_gold: {
      chassis: '#C8B898',
      faceplate: '#D6C7A8',
      trim: '#2A2723',
      wood: '#6E3B20',
      metal: '#E5C370',
      disc: '#D4E0EC',
      label: '#2F6FD6',
      vfd: '#4CE8C8',
      led: '#FF6B35'
    },
    titanium_studio: {
      chassis: '#6E7785',
      faceplate: '#58606E',
      trim: '#20242C',
      wood: '#5A4434',
      metal: '#B8C4D0',
      disc: '#CAD8E6',
      label: '#3B8C5A',
      vfd: '#38F2B8',
      led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_hifi;
  const vfdHex = resolveHex(accentColor, pal.vfd);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const hasWoodCheeks = deckEdition === 'flagship_wood';
  const hasRackEars = deckEdition === 'rackmount_pro';
  const hasDiscLoaded = deckEdition !== 'minimal_deck';
  const hasRemoteDock = deckEdition === 'flagship_wood';

  const bodyW = chassisWidth * S;
  const bodyH = 0.168 * S;
  const bodyD = 0.46 * S;
  const footH = 0.028 * S;
  const footY = footH * 0.5;
  const bodyCenterY = footH + bodyH * 0.5;
  const topY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;

  const trayW = Math.min(bodyW * 0.66, 0.42 * S);
  const trayH = 0.046 * S;
  const trayD = 0.36 * S;
  const trayX = -bodyW * 0.11;
  const trayY = footH + bodyH * 0.66;
  const traySlideMax = 0.25 * S;
  const rDisc = Math.min(trayW * 0.44, 0.168 * S);
  const rFoot = 0.034 * S;
  const rJog = 0.032 * S;
  const vfdW = bodyW * 0.36;
  const vfdH = 0.044 * S;
  const vfdX = -bodyW * 0.22;
  const vfdY = footH + bodyH * 0.28;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, footY, bodyCenterY, topY, frontZ, rearZ,
    trayW, trayH, trayD, trayX, trayY, traySlideMax, rDisc, rFoot, rJog,
    vfdW, vfdH, vfdX, vfdY, smoothVal,
    hasWoodCheeks, hasRackEars, hasDiscLoaded, hasRemoteDock
  });

  const matChassis = makeMat('mat_ld_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.38,
    metalness: 0.46,
    hdrMetalness: 0.80,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFaceplate = makeMat('mat_ld_faceplate', 'primary_surface', {
    color: pal.faceplate,
    roughness: 0.34,
    metalness: 0.48,
    hdrMetalness: 0.84,
    microTexture: true,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_ld_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matWood = makeMat('mat_ld_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_ld_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDisc = makeMat('mat_ld_disc', 'metal_hardware', {
    color: pal.disc,
    roughness: 0.14,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_ld_glass', 'glass_clear', {
    color: '#162632',
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_ld_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRcaYellow = makeMat('mat_ld_rca_yellow', 'cloth_accent', { color: '#E8B828', roughness: 0.46, metalness: 0.04 });
  const matRcaRed = makeMat('mat_ld_rca_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.46, metalness: 0.04 });
  const matRcaWhite = makeMat('mat_ld_rca_white', 'cloth_accent', { color: '#EEF5FB', roughness: 0.46, metalness: 0.04 });

  const matVfdDecal = makeCanvasDecal('mat_ld_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#071219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#173A4A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    ctx2d.fillStyle = vfdHex;
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CH 04  01:12:48', 24, 68, w - 180);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SIDE A', w - 132, 46, 112);
    ctx2d.fillStyle = vfdHex;
    ctx2d.fillText('CAV · DIG', w - 132, 78, 112);

    for (let i = 0; i < 18; i++) {
      const barX = 26 + i * 24;
      const barH = i < 13 ? 16 : 12;
      ctx2d.fillStyle = i > 13 ? '#FF4D6D' : vfdHex;
      ctx2d.fillRect(barX, 102, 16, barH);
    }
    ctx2d.fillStyle = '#9BD8E8';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DIGITAL AUDIO  ·  AUTO-REVERSE', 24, 142, w - 48);
  }, {
    width: 512,
    height: 160,
    transparent: false,
    roughness: 0.20,
    metalness: 0.06,
    emissive: vfdHex,
    emissiveIntensity: nightMode ? 1.25 : 0.42,
    dayEmissive: vfdHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: vfdHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_ld_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A857';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LASERDISC', w * 0.5, 34, w - 20);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('DIGITAL OPTICAL DECK', w * 0.5, 54, w - 20);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });

  const matDiscLabel = makeCanvasDecal('mat_ld_disc_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.label;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F4DFB0';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SIDE A · CAV', cx, cy - 38, w * 0.62);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('STEREO HI-FI', cx, cy + 54, w * 0.62);
    ctx2d.fillStyle = '#181B22';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.13, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.10 });

  const matRearPlateDecal = makeCanvasDecal('mat_ld_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7E8A9A';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL LD-9000X · CLASS 1 LASER', 16, 30, w - 32);
    ctx2d.fillStyle = '#A8B4C2';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('AC 100-240V ~ 50/60Hz 42W', 16, 54, w - 32);
    ctx2d.fillText('VIDEO OUT / S-VIDEO / OPTICAL', 16, 76, w - 32);
  }, { width: 320, height: 96, roughness: 0.45, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_hifi;
    const vHex = rHex(applied.accentColor, p.vfd);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ld_chassis) matByName.mat_ld_chassis.color.set(p.chassis);
    if (matByName.mat_ld_faceplate) matByName.mat_ld_faceplate.color.set(p.faceplate);
    if (matByName.mat_ld_trim) matByName.mat_ld_trim.color.set(p.trim);
    if (matByName.mat_ld_wood) matByName.mat_ld_wood.color.set(p.wood);
    if (matByName.mat_ld_metal) matByName.mat_ld_metal.color.set(p.metal);
    if (matByName.mat_ld_disc) matByName.mat_ld_disc.color.set(p.disc);
    if (matByName.mat_ld_led) {
      matByName.mat_ld_led.color.set(lHex);
      setDayEmissive(matByName.mat_ld_led, lHex, 0.45);
      setNightEmissive(matByName.mat_ld_led, lHex, 1.45);
    }
    if (matByName.mat_ld_vfd_decal) {
      setDayEmissive(matByName.mat_ld_vfd_decal, vHex, 0.42);
      setNightEmissive(matByName.mat_ld_vfd_decal, vHex, 1.25);
    }
  });

  // --- Primary Chassis & Isolation Feet ---
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.012 * S, 2, L.smoothVal));
  const chassisMesh = markNamedPart(makeMesh('ld_chassis_body', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.012 * S, L.bodyH - 0.012 * S, 0.022 * S, 0.008 * S, 2, L.smoothVal));
  const faceMesh = markNamedPart(makeMesh('ld_front_faceplate', faceGeo, matFaceplate));
  faceMesh.position.set(0, L.bodyCenterY, L.frontZ + 0.004 * S);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.88, 0],
    [L.rFoot, 0.006 * S],
    [L.rFoot * 0.96, L.footH * 0.72],
    [L.rFoot * 0.82, L.footH],
    [0, L.footH]
  ], 16);
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.04, 0],
    [L.rFoot * 1.04, 0.008 * S],
    [0, 0.008 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.068 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.068 * S);
      const foot = makeMesh(`ld_foot_${tag}`, footGeo, matTrim);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const ring = makeMesh(`ld_foot_ring_${tag}`, footRingGeo, matMetal);
      ring.position.set(fx, 0.008 * S, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // --- Top Panel Ventilation Louvers (Top-Down Polish) ---
  const ventBaseGeo = makeRoundedBox(L.bodyW * 0.64, 0.008 * S, L.bodyD * 0.34, 0.003 * S, 1, 2.4);
  const ventBase = makeMesh('ld_top_vent_plate', ventBaseGeo, matTrim);
  ventBase.position.set(-L.bodyW * 0.04, L.topY + 0.003 * S, -L.bodyD * 0.14);
  animGroup.add(ventBase);
  ventBaseGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW * 0.58, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const slat = makeMesh(`ld_top_vent_slat_${i + 1}`, slatGeo, matChassis);
    slat.position.set(-L.bodyW * 0.04, L.topY + 0.008 * S, -L.bodyD * 0.25 + i * 0.022 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // --- Structure Edition Variants: Flagship Wood Cheeks / Rackmount Ears ---
  if (L.hasWoodCheeks) {
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH + 0.008 * S, L.bodyD + 0.012 * S, 0.007 * S, 2, 2.5));
    const screwGeo = makeLatheProfile([[0, 0], [0.005 * S, 0], [0.005 * S, 0.004 * S], [0, 0.004 * S]], 10);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cheek = markNamedPart(makeMesh(`ld_wood_cheek_${sideTag}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.bodyW * 0.5 + 0.010 * S), L.bodyCenterY, 0.002 * S);
      animGroup.add(cheek);

      for (const [si, sz] of [[1, -L.bodyD * 0.34], [2, L.bodyD * 0.34]]) {
        const screw = makeMesh(`ld_cheek_screw_${sideTag}_${si}`, screwGeo, matMetal);
        screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        screw.position.set(sx * (L.bodyW * 0.5 + 0.021 * S), L.bodyCenterY, sz);
        animGroup.add(screw);
      }
    }
    cheekGeo.dispose();
    screwGeo.dispose();
  } else if (L.hasRackEars) {
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.bodyH - 0.008 * S, 0.014 * S, 0.004 * S, 1, 2.5));
    const handleBarGeo = makeRoundedBox(0.012 * S, L.bodyH * 0.56, 0.012 * S, 0.004 * S, 1, 2.4);
    const handlePostGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.036 * S, 0.003 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const earX = sx * (L.bodyW * 0.5 + 0.018 * S);
      const ear = markNamedPart(makeMesh(`ld_rack_ear_${sideTag}`, earGeo, matTrim));
      ear.position.set(earX, L.bodyCenterY, L.frontZ + 0.002 * S);
      animGroup.add(ear);

      const bar = makeMesh(`ld_rack_handle_${sideTag}`, handleBarGeo, matMetal);
      bar.position.set(earX, L.bodyCenterY, L.frontZ + 0.038 * S);
      animGroup.add(bar);

      for (const [pi, py] of [[1, -L.bodyH * 0.24], [2, L.bodyH * 0.24]]) {
        const post = makeMesh(`ld_rack_post_${sideTag}_${pi}`, handlePostGeo, matMetal);
        post.position.set(earX, L.bodyCenterY + py, L.frontZ + 0.020 * S);
        animGroup.add(post);
      }
    }
    earGeo.dispose();
    handleBarGeo.dispose();
    handlePostGeo.dispose();
  }

  // --- Front Recessed Tray Bay & VFD Display ---
  const trayBayGeo = makeRecessedPanel(L.trayW + 0.016 * S, L.trayH + 0.014 * S, 0.036 * S, 0.008 * S, 0.026 * S, 0.004 * S, { upAxis: '+z' });
  const trayBay = markNamedPart(makeMesh('ld_tray_bay', trayBayGeo, matTrim));
  trayBay.position.set(L.trayX, L.trayY, L.frontZ + 0.003 * S);
  animGroup.add(trayBay);
  trayBayGeo.dispose();

  const vfdBezelGeo = makeRecessedPanel(L.vfdW + 0.018 * S, L.vfdH + 0.014 * S, 0.022 * S, 0.008 * S, 0.014 * S, 0.004 * S, { upAxis: '+z' });
  const vfdBezel = markNamedPart(makeMesh('ld_vfd_bezel', vfdBezelGeo, matTrim));
  vfdBezel.position.set(L.vfdX, L.vfdY, L.frontZ + 0.008 * S);
  animGroup.add(vfdBezel);
  vfdBezelGeo.dispose();

  const vfdBackGeo = makeRoundedBox(L.vfdW, L.vfdH, 0.006 * S, 0.002 * S, 1, 2.4);
  const vfdBack = makeMesh('ld_vfd_screen', vfdBackGeo, matTrim, false);
  vfdBack.position.set(L.vfdX, L.vfdY, L.frontZ + 0.009 * S);
  animGroup.add(vfdBack);
  vfdBackGeo.dispose();

  mountSurfaceDecal('ld_vfd_readout', vfdBack, matVfdDecal, [L.vfdW * 0.96, L.vfdH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(L.vfdW + 0.004 * S, L.vfdH + 0.004 * S, 0.004 * S, 0.002 * S, 1, 2.4);
  const vfdGlass = markNamedPart(makeMesh('ld_vfd_glass', vfdGlassGeo, matGlass, false));
  vfdGlass.position.set(L.vfdX, L.vfdY, L.frontZ + 0.020 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  mountSurfaceDecal('ld_front_badge', faceMesh, matBadgeDecal, [0.115 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [L.bodyW * 0.30, L.bodyH * 0.30],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Articulated Prismatic Motorized Disc Tray ---
  const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [L.trayX, L.trayY, L.frontZ + 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.traySlideMax] },
    defaultOpenRatio: openAmount
  }));
  const trayOffset = makeOffsetGroup(trayPivot, 'drawer_tray_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.traySlideMax]
  });

  const trayCarrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.008 * S, 0.016 * S, L.trayD, 0.004 * S, 1, 2.4));
  const trayCarrier = markNamedPart(makeMesh('ld_tray_carrier', trayCarrierGeo, matTrim));
  trayCarrier.position.set(0, -0.010 * S, -L.trayD * 0.5 + 0.002 * S);
  trayOffset.add(trayCarrier);
  trayCarrierGeo.dispose();

  const trayFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, 0.018 * S, 0.005 * S, 2, L.smoothVal));
  const trayFront = markNamedPart(makeMesh('ld_tray_front_bezel', trayFrontGeo, matFaceplate));
  trayFront.position.set(0, 0, 0.006 * S);
  trayOffset.add(trayFront);
  trayFrontGeo.dispose();

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.016 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  const trayLip = makeMesh('ld_tray_gold_lip', trayLipGeo, matMetal);
  trayLip.position.set(0, -L.trayH * 0.34, 0.015 * S);
  trayOffset.add(trayLip);
  trayLipGeo.dispose();

  const railGeo = makeRoundedBox(0.014 * S, 0.012 * S, L.trayD + 0.08 * S, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`ld_tray_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sx * (L.trayW * 0.45), -0.010 * S, -L.trayD * 0.5 - 0.03 * S);
    trayOffset.add(rail);
  }
  railGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.006 * S],
    [0.011 * S, 0.009 * S],
    [0.009 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 16);
  const spindle = makeMesh('ld_tray_spindle', spindleGeo, matMetal);
  spindle.position.set(0, -0.002 * S, -L.trayD * 0.48);
  trayOffset.add(spindle);
  spindleGeo.dispose();

  if (L.hasDiscLoaded) {
    const discGeo = makeLatheProfile([
      [0, 0],
      [L.rDisc, 0],
      [L.rDisc, 0.0035 * S],
      [L.rDisc * 0.98, 0.005 * S],
      [0, 0.005 * S]
    ], 32);
    const discMesh = markNamedPart(makeMesh('ld_laserdisc_platter', discGeo, matDisc));
    discMesh.position.set(0, 0.002 * S, -L.trayD * 0.48);
    trayOffset.add(discMesh);
    discGeo.dispose();

    const labelDiam = L.rDisc * 0.68;
    mountSurfaceDecal('ld_disc_center_label', discMesh, matDiscLabel, [labelDiam, labelDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: trayOffset
    });
  }

  // --- Tactile Front Controls & Jog/Shuttle Dial ---
  const jogPivot = markNamedPart(mountPivotAtLocal('jog_dial_pivot', animGroup, [L.bodyW * 0.34, footH + bodyH * 0.38, L.frontZ + 0.015 * S], {
    role: 'jog_shuttle_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const jogBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rJog * 1.12, 0],
    [L.rJog * 1.08, 0.012 * S],
    [L.rJog * 0.94, 0.014 * S],
    [L.rJog * 0.90, 0.024 * S],
    [L.rJog * 0.80, 0.026 * S],
    [0, 0.026 * S]
  ], 24);
  const jogDial = markNamedPart(makeMesh('ld_jog_dial', jogBaseGeo, matTrim));
  jogDial.rotation.x = Math.PI * 0.5;
  jogPivot.add(jogDial);
  jogBaseGeo.dispose();

  const jogRingGeo = makeLatheProfile([
    [0, 0],
    [L.rJog * 1.16, 0],
    [L.rJog * 1.16, 0.006 * S],
    [0, 0.006 * S]
  ], 24);
  const jogRing = makeMesh('ld_jog_trim_ring', jogRingGeo, matMetal);
  jogRing.rotation.x = Math.PI * 0.5;
  jogRing.position.set(0, 0, 0.002 * S);
  jogPivot.add(jogRing);
  jogRingGeo.dispose();

  const dimpleGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const jogDimple = makeMesh('ld_jog_finger_dimple', dimpleGeo, matMetal);
  jogDimple.position.set(L.rJog * 0.45, L.rJog * 0.35, 0.025 * S);
  jogPivot.add(jogDimple);
  dimpleGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  const transportBtns = [
    ['power', -L.bodyW * 0.43, footH + bodyH * 0.72, matMetal],
    ['eject', L.bodyW * 0.25, footH + bodyH * 0.66, matMetal],
    ['play', L.bodyW * 0.06, footH + bodyH * 0.32, matMetal],
    ['pause', L.bodyW * 0.12, footH + bodyH * 0.32, matTrim],
    ['stop', L.bodyW * 0.18, footH + bodyH * 0.32, matTrim],
    ['skip_prev', L.bodyW * 0.06, footH + bodyH * 0.18, matTrim],
    ['skip_next', L.bodyW * 0.12, footH + bodyH * 0.18, matTrim],
    ['side_ab', L.bodyW * 0.18, footH + bodyH * 0.18, matTrim]
  ];
  for (const [bName, bx, by, bMat] of transportBtns) {
    const btn = makeMesh(`ld_btn_${bName}`, btnGeo, bMat);
    btn.position.set(bx, by, L.frontZ + 0.018 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const ledGeo = makeRoundedBox(0.012 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (const [lName, lx, ly] of [
    ['power', -L.bodyW * 0.43, footH + bodyH * 0.84],
    ['play', L.bodyW * 0.06, footH + bodyH * 0.44],
    ['digital', L.bodyW * 0.25, footH + bodyH * 0.54]
  ]) {
    const led = makeMesh(`ld_led_${lName}`, ledGeo, matLed, false);
    led.position.set(lx, ly, L.frontZ + 0.018 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const phoneJackGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.010 * S], [0, 0.010 * S]], 12);
  const phoneJack = makeMesh('ld_headphone_jack', phoneJackGeo, matMetal);
  phoneJack.rotation.x = Math.PI * 0.5;
  phoneJack.position.set(-L.bodyW * 0.43, footH + bodyH * 0.24, L.frontZ + 0.014 * S);
  animGroup.add(phoneJack);
  phoneJackGeo.dispose();

  // --- Optional Docked Retro IR Remote (Flagship Edition) ---
  if (L.hasRemoteDock) {
    const remGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.018 * S, 0.185 * S, 0.005 * S, 2, 2.4));
    const remote = markNamedPart(makeMesh('ld_ir_remote', remGeo, matTrim));
    remote.position.set(L.bodyW * 0.30, L.topY + 0.009 * S, 0.03 * S);
    remote.rotation.y = -0.14;
    animGroup.add(remote);
    remGeo.dispose();

    const remBtnGeo = makeRoundedBox(0.014 * S, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.4);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const rb = makeMesh(`ld_remote_btn_${r}_${c}`, remBtnGeo, r === 0 && c === 2 ? matLed : matMetal, false);
        rb.position.set((c - 1) * 0.020 * S, 0.010 * S, -0.055 * S + r * 0.022 * S);
        remote.add(rb);
      }
    }
    remBtnGeo.dispose();
  }

  // --- Rear AV Terminal Bay (Back-3/4 Polish) ---
  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.84, L.bodyH * 0.72, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('ld_rear_io_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.bodyCenterY, L.rearZ - 0.003 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rcaCollarGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.014 * S], [0, 0.014 * S]], 12);
  const rcaPinGeo = makeLatheProfile([[0, 0], [0.006 * S, 0], [0.006 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const rcaPorts = [
    ['video_1', -L.bodyW * 0.32, footH + bodyH * 0.60, matRcaYellow],
    ['audio_l', -L.bodyW * 0.26, footH + bodyH * 0.60, matRcaWhite],
    ['audio_r', -L.bodyW * 0.20, footH + bodyH * 0.60, matRcaRed],
    ['video_2', -L.bodyW * 0.32, footH + bodyH * 0.38, matRcaYellow],
    ['coax_rf', -L.bodyW * 0.26, footH + bodyH * 0.38, matMetal],
    ['optical', -L.bodyW * 0.20, footH + bodyH * 0.38, matTrim]
  ];
  for (const [pName, px, py, pMat] of rcaPorts) {
    const collar = makeMesh(`ld_rca_collar_${pName}`, rcaCollarGeo, pMat);
    collar.rotation.x = -Math.PI * 0.5;
    collar.position.set(px, py, L.rearZ - 0.006 * S);
    animGroup.add(collar);

    const pin = makeMesh(`ld_rca_pin_${pName}`, rcaPinGeo, matMetal);
    pin.rotation.x = -Math.PI * 0.5;
    pin.position.set(px, py, L.rearZ - 0.008 * S);
    animGroup.add(pin);
  }
  rcaCollarGeo.dispose();
  rcaPinGeo.dispose();

  const acInletGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.014 * S], [0.022 * S, 0.014 * S], [0.022 * S, -0.006 * S], [0.012 * S, -0.014 * S], [-0.012 * S, -0.014 * S], [-0.022 * S, -0.006 * S]],
    0.012 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const acInlet = makeMesh('ld_rear_ac_inlet', acInletGeo, matTrim);
  acInlet.position.set(L.bodyW * 0.30, footH + bodyH * 0.48, L.rearZ - 0.008 * S);
  animGroup.add(acInlet);
  acInletGeo.dispose();

  mountSurfaceDecal('ld_rear_spec_plate', chassisMesh, matRearPlateDecal, [0.18 * S, 0.056 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.04, 0],
    surfaceOffset: 0.0055 * S,
    parent: animGroup
  });

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', trayOffset, [0, 0.008 * S, -L.trayD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(chassisMesh, {
    name: 'col_ld_chassis',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trayCarrier, {
    name: 'col_ld_tray',
    type: 'box',
    parentNode: trayOffset,
    layer: 'mechanism'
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