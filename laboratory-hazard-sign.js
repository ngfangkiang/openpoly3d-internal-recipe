// Asset: laboratory_hazard_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'laboratory_hazard_sign',
  name: 'Laboratory Hazard Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'hazard_warning', 'customizable_colorway'],
  sceneTags: ['laboratory', 'hazard', 'sign', 'biohazard', 'radiation', 'cryo', 'cleanroom', 'safety', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach zone facing the primary warning display',
    top_stack: 'Top crown mount for status markers or overhead warning attachments',
    wall_mount: 'Rear service panel mount for auxiliary sensors or safety clipboards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'biohazard_yellow',
      options: ['biohazard_yellow', 'radiation_amber', 'cryo_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 1.95,
      max: 3.10,
      step: 0.05
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasBeacon: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'BSL-3 Biohazard Pylon',
      values: { colorway: 'biohazard_yellow', accentColor: '', signHeight: 2.45, panelCount: 2, hasBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cryo Marker',
      values: { colorway: 'cryo_cyan', accentColor: '', signHeight: 1.95, panelCount: 1, hasBeacon: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Radiation Gantry Sign',
      values: { colorway: 'radiation_amber', accentColor: '', signHeight: 3.10, panelCount: 2, hasBeacon: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Lockdown Alert',
      values: { colorway: 'biohazard_yellow', accentColor: '#FF9E2C', signHeight: 2.55, panelCount: 2, hasBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Board Cryo Beacon',
      values: { colorway: 'cryo_cyan', accentColor: '#00E5FF', signHeight: 2.30, panelCount: 1, hasBeacon: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'lab_emergency_eyewash_station',
    'biohazard_waste_drum',
    'cleanroom_airlock_console',
    'laboratory_fume_hood'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['biohazard_yellow', 'radiation_amber', 'cryo_cyan'], 'biohazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 1.95, 3.10, 2.45);
  const panelCount = clampInt(options.panelCount, 1, 2, 2);
  const hasBeacon = options.hasBeacon !== undefined ? Boolean(options.hasBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, panelCount, hasBeacon, nightMode, scale: scaleVal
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
    biohazard_yellow: {
      housing: '#E8B828',
      frame: '#343B46',
      steel: '#B8C4D0',
      rubber: '#2A2F37',
      beacon: '#FF9E2C',
      status: '#FF4D4F',
      glass: '#BCE6FA',
      bgHex: '#F7D248',
      fgHex: '#1C2026',
      bannerHex: '#1C2026',
      bannerText: '#F7D248',
      header: 'CAUTION',
      subText: 'BIOHAZARD LAB · BSL-3',
      auxText: 'PPE & RESPIRATOR REQUIRED'
    },
    radiation_amber: {
      housing: '#D9822B',
      frame: '#2E333D',
      steel: '#AEB9C6',
      rubber: '#252930',
      beacon: '#FF6B2B',
      status: '#FF9E2C',
      glass: '#FFD8A8',
      bgHex: '#F5A623',
      fgHex: '#1B1D22',
      bannerHex: '#1B1D22',
      bannerText: '#F5A623',
      header: 'DANGER',
      subText: 'IONIZING RADIATION',
      auxText: 'DOSIMETER BADGE MANDATORY'
    },
    cryo_cyan: {
      housing: '#DCE6F0',
      frame: '#334152',
      steel: '#C4D0DC',
      rubber: '#29303A',
      beacon: '#00E5FF',
      status: '#00E5FF',
      glass: '#A8EEFF',
      bgHex: '#EDF6FC',
      fgHex: '#103754',
      bannerHex: '#0D4F8B',
      bannerText: '#FFFFFF',
      header: 'WARNING',
      subText: 'CRYOGENIC ZONE · -196°C',
      auxText: 'INSULATED GLOVES REQUIRED'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.biohazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const statusHex = resolveHex(accentColor, pal.status);
  const sm = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const S = scaleVal;
  const totalH = signHeight * S;
  const footH = 0.036 * S;
  const plinthW = 1.06 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.62 * S;
  const collarW = 0.88 * S;
  const collarH = 0.075 * S;
  const collarD = 0.44 * S;
  const plinthTopY = footH + plinthH + collarH;

  const postSpanX = 0.36 * S;
  const rPost = 0.042 * S;
  const boardW = 1.04 * S;
  const boardH = 0.86 * S;
  const boardD = 0.14 * S;
  const recessD = 0.034 * S;
  const boardBorder = 0.056 * S;
  const innerW = boardW - boardBorder * 2;
  const innerH = boardH - boardBorder * 2;

  const beaconTotalH = hasBeacon ? 0.28 * S : 0;
  const boardTopY = totalH - beaconTotalH;
  const boardCenterY = boardTopY - boardH * 0.5;
  const boardBotY = boardTopY - boardH;

  const subW = 0.90 * S;
  const subH = 0.24 * S;
  const subD = 0.11 * S;
  const subCenterY = boardBotY - 0.075 * S - subH * 0.5;

  const crossBraceY = plinthTopY + (boardBotY - plinthTopY) * (panelCount === 2 ? 0.34 : 0.48);
  const rConduit = 0.017 * S;
  const rBeacon = 0.095 * S;
  const rGuard = 0.009 * S;

  const L = strictLayout({
    S, totalH, footH, plinthW, plinthH, plinthD, collarW, collarH, collarD, plinthTopY,
    postSpanX, rPost, boardW, boardH, boardD, recessD, boardBorder, innerW, innerH,
    beaconTotalH, boardTopY, boardCenterY, boardBotY,
    subW, subH, subD, subCenterY, crossBraceY, rConduit, rBeacon, rGuard,
    panelCount, hasBeacon: hasBeacon ? 1 : 0
  });

  const matHousing = makeMat('mat_sign_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_sign_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82, microTexture: true, microKind: 'metal'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.25,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: statusHex, roughness: 0.16, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.20,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matMainDecal = makeCanvasDecal('mat_hazard_main_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bgHex;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.fgHex;
    ctx2d.lineWidth = 18;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = pal.bannerHex;
    ctx2d.fillRect(28, 28, w - 56, 96);

    ctx2d.fillStyle = pal.bannerText;
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.header, w * 0.5, 78, w - 96);

    const cx = w * 0.5;
    const cy = h * 0.54;
    if (colorway === 'biohazard_yellow') {
      ctx2d.strokeStyle = pal.fgHex;
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 118);
      ctx2d.lineTo(cx + 126, cy + 92);
      ctx2d.lineTo(cx - 126, cy + 92);
      ctx2d.closePath();
      ctx2d.stroke();

      const rLobe = 38;
      const dist = 34;
      ctx2d.lineWidth = 13;
      for (let i = 0; i < 3; i++) {
        const a = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
        ctx2d.beginPath();
        ctx2d.arc(cx + Math.cos(a) * dist, cy + 16 + Math.sin(a) * dist, rLobe, 0, Math.PI * 2);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = pal.bgHex;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + 16, 20, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = pal.fgHex;
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy + 16, 13, 0, Math.PI * 2);
      ctx2d.stroke();
    } else if (colorway === 'radiation_amber') {
      ctx2d.fillStyle = pal.fgHex;
      for (let i = 0; i < 3; i++) {
        const a0 = -Math.PI * 0.5 + (i * Math.PI * 2) / 3 - 0.52;
        const a1 = a0 + 1.04;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.arc(cx, cy, 108, a0, a1);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = pal.bgHex;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.fgHex;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx2d.fill();
    } else {
      ctx2d.strokeStyle = pal.fgHex;
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 112);
      ctx2d.lineTo(cx + 112, cy);
      ctx2d.lineTo(cx, cy + 112);
      ctx2d.lineTo(cx - 112, cy);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.lineWidth = 10;
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + Math.cos(a) * 72, cy + Math.sin(a) * 72);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#00B8D9';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = pal.fgHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText(pal.subText, w * 0.5, h - 54, w - 84);
  }, {
    width: 512, height: 512, roughness: 0.34, metalness: 0.04, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.72 : 0.10,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.72
  });

  const matChevronDecal = makeCanvasDecal('mat_hazard_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.housing;
    const stripeW = 36;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.7, 0);
      ctx2d.lineTo(x + h * 0.7, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#14181E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 256, height: 64, roughness: 0.48, metalness: 0.08, transparent: false });

  const matRearDecal = makeCanvasDecal('mat_hazard_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D5DCE4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B323C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAFETY INSPECTION LOG', w * 0.5, 31, w - 44);
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('24V DC · IP65 SEALED', w * 0.5, 74, w - 40);
    ctx2d.fillText('UNIT ID: LAB-HZ-04', w * 0.5, 102, w - 40);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.18, transparent: false });

  let matAuxDecal = null;
  if (panelCount === 2) {
    matAuxDecal = makeCanvasDecal('mat_hazard_aux_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.bannerHex;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.housing;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.bannerText;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.auxText, w * 0.5, h * 0.5, w - 56);
    }, {
      width: 512, height: 128, roughness: 0.36, metalness: 0.06, transparent: false,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.55 : 0.08,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55
    });
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.biohazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.housing);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_sign_rubber) matByName.mat_sign_rubber.color.set(p.rubber);
    if (matByName.mat_sign_glass) matByName.mat_sign_glass.color.set(p.glass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.25);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_status_led, sHex, 0.20);
      setNightEmissive(matByName.mat_status_led, sHex, 1.25);
    }
    if (matByName.mat_hazard_main_decal) {
      setDayEmissive(matByName.mat_hazard_main_decal, '#FFFFFF', 0.10);
      setNightEmissive(matByName.mat_hazard_main_decal, '#FFFFFF', 0.72);
    }
    if (matByName.mat_hazard_aux_decal) {
      setDayEmissive(matByName.mat_hazard_aux_decal, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_hazard_aux_decal, '#FFFFFF', 0.55);
    }
  });

  // 1. Weighted Plinth & Rubber Leveling Feet
  const footGeo = makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.014 * S, { segments: 2, smoothness: sm });
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`sign_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.11 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.10 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, {
    segments: 2, smoothness: sm, taper: 0.92, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('sign_plinth_base', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.018 * S, {
    segments: 2, smoothness: sm, taper: 0.94, taperAnchor: 'bottom'
  }));
  const collarMesh = markNamedPart(makeMesh('sign_plinth_collar', collarGeo, matHousing));
  collarMesh.position.set(0, L.footH + L.plinthH + L.collarH * 0.5 - 0.010 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.022 * S, 6)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.collarW * 0.5 - 0.06 * S), L.plinthTopY + 0.002 * S, sz * (L.collarD * 0.5 - 0.06 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  mountSurfaceDecal('plinth_chevron_front', plinthMesh, matChevronDecal, [L.plinthW * 0.82, L.plinthH * 0.58], {
    face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('plinth_chevron_rear', plinthMesh, matChevronDecal, [L.plinthW * 0.82, L.plinthH * 0.58], {
    face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 2. Twin Structural Stanchion Posts, Flanges, Cross-Brace & Side Safety Bumpers
  const postLen = L.boardTopY - L.plinthTopY + 0.01 * S;
  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost, 0],
    [L.rPost, postLen],
    [0, postLen]
  ], 14);
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 1.95, 0],
    [L.rPost * 1.85, 0.036 * S],
    [L.rPost * 1.35, 0.088 * S],
    [L.rPost * 1.25, 0.125 * S],
    [0, 0.125 * S]
  ], 12));

  const postNodes = [];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postSpanX;
    const flange = makeMesh(`post_flange_${tag}`, flangeGeo, matFrame);
    flange.position.set(px, L.plinthTopY - 0.014 * S, 0);
    animGroup.add(flange);

    const post = markNamedPart(makeMesh(`sign_post_${tag}`, postGeo, matSteel));
    post.position.set(px, L.plinthTopY - 0.025 * S, 0);
    animGroup.add(post);
    postNodes.push(post);

    const bumperPts = [
      [px + sx * 0.02 * S, L.plinthTopY + 0.01 * S, 0],
      [px + sx * 0.15 * S, L.plinthTopY + 0.08 * S, 0],
      [px + sx * 0.16 * S, L.crossBraceY - 0.04 * S, 0],
      [px + sx * 0.01 * S, L.crossBraceY + 0.03 * S, 0]
    ];
    const bumperGeo = makeTaperedTube(bumperPts, 0.020 * S, 18, 10, { capEnds: true });
    const bumper = makeMesh(`side_bumper_${tag}`, bumperGeo, matHousing);
    animGroup.add(bumper);
    bumperGeo.dispose();
  }
  postGeo.dispose();
  flangeGeo.dispose();

  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSpanX * 2 + 0.04 * S, 0.082 * S, 0.092 * S, 0.014 * S, {
    segments: 2, smoothness: sm
  }));
  const crossBrace = markNamedPart(makeMesh('sign_cross_brace', braceGeo, matFrame));
  crossBrace.position.set(0, L.crossBraceY, 0);
  animGroup.add(crossBrace);
  braceGeo.dispose();

  // 3. Hero Illuminated Hazard Sign Housing (Front Display + Rear Cooling Vents & Inspection Plate)
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.boardBorder, L.recessD, 0.018 * S, {
    upAxis: '+z'
  });
  const boardMesh = markNamedPart(makeMesh('sign_housing_frame', boardGeo, matHousing));
  boardMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  mountSurfaceDecal('sign_main_decal', boardMesh, matMainDecal, [L.innerW * 0.985, L.innerH * 0.985], {
    face: '+z', insideRecess: true, recessDepth: L.recessD, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const glassGeo = makeRoundedBox(L.innerW + 0.008 * S, L.innerH + 0.008 * S, 0.008 * S, 0.003 * S, { segments: 1, smoothness: 2.2 });
  const glassMesh = markNamedPart(makeMesh('sign_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.boardCenterY, L.boardD * 0.5 - 0.010 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.boardD + 0.026 * S, 0.014 * S, {
    segments: 2, smoothness: sm
  }));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const clampMesh = makeMesh(`board_clamp_${cTag}`, clampGeo, matFrame);
      clampMesh.position.set(
        sx * (L.boardW * 0.5 - 0.022 * S),
        L.boardCenterY + sy * (L.boardH * 0.5 - 0.022 * S),
        0
      );
      animGroup.add(clampMesh);

      const rivet = makeMesh(`board_rivet_${cTag}`, rivetGeo, matSteel);
      rivet.position.set(
        sx * (L.boardW * 0.5 - 0.022 * S),
        L.boardCenterY + sy * (L.boardH * 0.5 - 0.022 * S),
        L.boardD * 0.5 + 0.014 * S
      );
      animGroup.add(rivet);
    }
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // Rear cooling louvers & service spec decal (Back-3/4 Polish)
  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.62, 0.036 * S, 0.026 * S, 0.008 * S, {
    segments: 1, smoothness: sm
  }));
  for (let vi = 0; vi < 3; vi++) {
    const vent = makeMesh(`rear_cooling_vent_${vi + 1}`, ventGeo, matFrame);
    vent.position.set(0, L.boardCenterY + (0.24 - vi * 0.085) * S, -L.boardD * 0.5 - 0.008 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('sign_rear_spec_decal', boardMesh, matRearDecal, [L.boardW * 0.46, L.boardH * 0.25], {
    face: '-z', offsetUV: [0, -L.boardH * 0.22], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 4. Rear Armored Electrical Junction Box, Shutoff Lever & Conduit
  const jBoxGeo = makeRecessedPanel(0.24 * S, 0.26 * S, 0.11 * S, 0.024 * S, 0.022 * S, 0.010 * S, {
    upAxis: '-z'
  });
  const jBoxMesh = markNamedPart(makeMesh('rear_junction_box', jBoxGeo, matFrame));
  jBoxMesh.position.set(0, L.crossBraceY + 0.02 * S, -0.075 * S);
  animGroup.add(jBoxMesh);
  jBoxGeo.dispose();

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.085 * S, 0.036 * S, 0.008 * S, { segments: 1, smoothness: sm }));
  const shutoffSwitch = makeMesh('rear_shutoff_handle', switchGeo, matHousing);
  shutoffSwitch.position.set(0.065 * S, L.crossBraceY + 0.03 * S, -0.135 * S);
  shutoffSwitch.rotation.x = 0.22;
  animGroup.add(shutoffSwitch);
  switchGeo.dispose();

  const conduitPts = [
    [-0.14 * S, L.plinthTopY - 0.015 * S, -0.10 * S],
    [-0.14 * S, L.crossBraceY - 0.10 * S, -0.11 * S],
    [-0.08 * S, L.crossBraceY + 0.02 * S, -0.09 * S],
    [-0.08 * S, L.boardBotY - 0.08 * S, -0.09 * S],
    [-0.06 * S, L.boardBotY + 0.03 * S, -0.04 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 24, 10, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('rear_power_conduit', conduitGeo, matSteel));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 5. Optional Auxiliary Lower Placard (panelCount === 2)
  if (panelCount === 2 && matAuxDecal) {
    const subGeo = makeRecessedPanel(L.subW, L.subH, L.subD, 0.032 * S, 0.024 * S, 0.012 * S, {
      upAxis: '+z'
    });
    const subMesh = markNamedPart(makeMesh('sub_placard_frame', subGeo, matFrame));
    subMesh.position.set(0, L.subCenterY, 0);
    animGroup.add(subMesh);
    subGeo.dispose();

    mountSurfaceDecal('sub_placard_decal', subMesh, matAuxDecal, [L.subW - 0.072 * S, L.subH - 0.072 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const subGlassGeo = makeRoundedBox(L.subW - 0.064 * S, L.subH - 0.064 * S, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.2 });
    const subGlass = makeMesh('sub_placard_glass', subGlassGeo, matGlass, false);
    subGlass.position.set(0, L.subCenterY, L.subD * 0.5 - 0.008 * S);
    animGroup.add(subGlass);
    subGlassGeo.dispose();

    const ledGeo = makeRoundedBox(0.034 * S, 0.072 * S, 0.018 * S, 0.006 * S, { segments: 1, smoothness: 2.3 });
    for (const sx of [-1, 1]) {
      const led = makeMesh(`status_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matStatusLed, false);
      led.position.set(sx * (L.subW * 0.5 + 0.010 * S), L.subCenterY, 0.014 * S);
      animGroup.add(led);
    }
    ledGeo.dispose();
  }

  // 6. Optional Top Safety Strobe Beacon Assembly (hasBeacon === true)
  if (hasBeacon) {
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.38, 0],
      [L.rBeacon * 1.28, 0.042 * S],
      [L.rBeacon * 1.08, 0.078 * S],
      [0, 0.078 * S]
    ], 16));
    const pedMesh = markNamedPart(makeMesh('beacon_pedestal', pedGeo, matFrame));
    pedMesh.position.set(0, L.boardTopY - 0.012 * S, 0);
    animGroup.add(pedMesh);
    pedGeo.dispose();

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.54, 0],
      [L.rBeacon * 0.58, 0.088 * S],
      [L.rBeacon * 0.36, 0.145 * S],
      [0, 0.152 * S]
    ], 10)));
    const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(0, L.boardTopY + 0.058 * S, 0);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.96, 0],
      [L.rBeacon * 0.98, 0.095 * S],
      [L.rBeacon * 0.84, 0.155 * S],
      [L.rBeacon * 0.50, 0.195 * S],
      [0, 0.205 * S]
    ], 18);
    const beaconDome = markNamedPart(makeMesh('beacon_dome', domeGeo, matGlass, false));
    beaconDome.position.set(0, L.boardTopY + 0.056 * S, 0);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const capRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.52, 0],
      [L.rBeacon * 0.46, 0.022 * S],
      [0, 0.022 * S]
    ], 14));
    const capRing = makeMesh('beacon_guard_cap', capRingGeo, matSteel);
    capRing.position.set(0, L.boardTopY + 0.258 * S, 0);
    animGroup.add(capRing);
    capRingGeo.dispose();

    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi * Math.PI) / 2 + Math.PI / 4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const gPts = [
        [ca * L.rBeacon * 1.15, L.boardTopY + 0.048 * S, sa * L.rBeacon * 1.15],
        [ca * L.rBeacon * 1.18, L.boardTopY + 0.165 * S, sa * L.rBeacon * 1.18],
        [ca * L.rBeacon * 0.86, L.boardTopY + 0.238 * S, sa * L.rBeacon * 0.86],
        [ca * L.rBeacon * 0.40, L.boardTopY + 0.266 * S, sa * L.rBeacon * 0.40]
      ];
      const gGeo = makeTaperedTube(gPts, L.rGuard, 14, 8, { capEnds: true });
      const guardRib = makeMesh(`beacon_guard_${gi + 1}`, gGeo, matSteel);
      animGroup.add(guardRib);
      gGeo.dispose();
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.boardCenterY, -L.boardD * 0.5 - 0.015 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, collarMesh], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([boardMesh, ...postNodes], {
    name: 'col_sign_upper',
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