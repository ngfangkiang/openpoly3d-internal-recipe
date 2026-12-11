// Asset: light_gun_shooter_cabinet | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'light_gun_shooter_cabinet',
  name: 'Light Gun Shooter Cabinet',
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
  affordances: ['placeable_floor', 'openable_container', 'arcade_interactive', 'customizable_colorway'],
  sceneTags: ['arcade', 'retro', 'light_gun', 'shooter', 'cabinet', 'crt', 'gaming'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower coin-service bay for cash box, tokens, or maintenance items',
    top_stack: 'Top roof deck above marquee lightbox for trophies, plushies, or small signs',
    slot_1: 'Primary light gun holster cradle on front control apron',
    slot_2: 'Control deck corner rest for arcade tokens or beverage cup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_crisis',
      options: ['crimson_crisis', 'cyber_cop', 'neon_dead']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.74,
      max: 1.04,
      step: 0.04
    },
    dualGunMode: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Crisis Deluxe Twin',
      values: { colorway: 'crimson_crisis', accentColor: '', cabinetWidth: 0.88, dualGunMode: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Upright',
      values: { colorway: 'cyber_cop', accentColor: '', cabinetWidth: 0.74, dualGunMode: false, openAmount: 0.0, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Widebody Twin',
      values: { colorway: 'neon_dead', accentColor: '', cabinetWidth: 1.04, dualGunMode: true, openAmount: 0.5, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Arcade Night Service Mode',
      values: { colorway: 'crimson_crisis', accentColor: '#00E5FF', cabinetWidth: 0.90, dualGunMode: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Widebody Solo Custom',
      values: { colorway: 'cyber_cop', accentColor: '#FF9E2C', cabinetWidth: 0.96, dualGunMode: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcade_token_dispenser',
    'retro_fighting_arcade_cabinet',
    'neon_arcade_marquee_sign',
    'arcade_vinyl_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_crisis', 'cyber_cop', 'neon_dead'], 'crimson_crisis');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.74, 1.04, 0.88);
  const dualGunMode = options.dualGunMode !== undefined ? Boolean(options.dualGunMode) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, dualGunMode, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    crimson_crisis: {
      body: '#C93442', trim: '#2A303B', molding: '#FF9E2C', metal: '#B8C4D0',
      darkMetal: '#39414E', gun1: '#D93B48', gun2: '#2F6FD6', hazard: '#F2B83B',
      glow: '#FF9E2C', screenBg: '#101A2E', marqueeTitle: 'CRISIS ZONE'
    },
    cyber_cop: {
      body: '#2A5DB8', trim: '#232A36', molding: '#00E5FF', metal: '#C4D0DC',
      darkMetal: '#343D4B', gun1: '#2F88E8', gun2: '#E85A3F', hazard: '#F4C430',
      glow: '#00E5FF', screenBg: '#0B1D2C', marqueeTitle: 'CYBER COP 99'
    },
    neon_dead: {
      body: '#4B2E6B', trim: '#22242E', molding: '#FF3B6B', metal: '#AEB9C6',
      darkMetal: '#323642', gun1: '#E03C72', gun2: '#3B9E62', hazard: '#E8A838',
      glow: '#FF3B6B', screenBg: '#190E26', marqueeTitle: 'NEON DEAD'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_crisis;
  const glowHex = resolveHex(accentColor, pal.glow);
  const moldingHex = resolveHex(accentColor, pal.molding);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const sideThick = 0.044 * S;
  const innerW = cabW - sideThick * 2;
  const footH = 0.032 * S;
  const plinthH = 0.095 * S;
  const lowerH = 0.62 * S;
  const lowerY = footH + plinthH + lowerH * 0.5;
  const lowerD = 0.60 * S;
  const lowerCenterZ = -0.05 * S;
  const lowerFrontZ = lowerCenterZ + lowerD * 0.5;
  const rearZ = -0.36 * S;
  const deckY = footH + plinthH + lowerH + 0.075 * S;
  const deckFrontZ = 0.43 * S;
  const crtCenterY = 1.24 * S;
  const crtCenterZ = 0.05 * S;
  const crtTiltX = -0.28;
  const marqueeY = 1.72 * S;
  const marqueeZ = 0.25 * S;
  const roofY = 1.88 * S;
  const coinDoorW = Math.min(innerW * 0.56, 0.36 * S);
  const coinDoorH = 0.42 * S;
  const coinDoorY = footH + plinthH + 0.30 * S;
  const pedalSpanX = dualGunMode ? innerW * 0.27 : 0;

  const L = strictLayout({
    S, cabW, sideThick, innerW, footH, plinthH, lowerH, lowerY, lowerD,
    lowerCenterZ, lowerFrontZ, rearZ, deckY, deckFrontZ,
    crtCenterY, crtCenterZ, crtTiltX, marqueeY, marqueeZ, roofY,
    coinDoorW, coinDoorH, coinDoorY, pedalSpanX, dualGunMode
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.50, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.28
  });
  const matTrim = makeMat('mat_cab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matMolding = makeMat('mat_cab_molding', 'secondary_trim', {
    color: moldingHex, roughness: 0.36, metalness: 0.08
  });
  const matMetal = makeMat('mat_cab_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_cab_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82
  });
  const matHazard = makeMat('mat_cab_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.58, metalness: 0.06
  });
  const matGun1 = makeMat('mat_gun_p1', 'cloth_accent', {
    color: pal.gun1, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.32
  });
  const matGun2 = makeMat('mat_gun_p2', 'cloth_accent', {
    color: pal.gun2, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.32
  });
  const matGlass = makeMat('mat_crt_glass', 'glass_clear', {
    color: '#A9DEF9', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCoinLight = makeMat('mat_coin_light', 'emissive_core', {
    color: '#FF5B36', roughness: 0.18, metalness: 0.08,
    emissive: '#FF5B36', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#FF5B36', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF5B36', nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_crt_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0C162A');
    grad.addColorStop(0.55, '#19294A');
    grad.addColorStop(1, '#0A101E');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1E335A';
    const bldgs = [[24, 170, 68, 190], [104, 130, 82, 230], [202, 195, 76, 165], [300, 145, 92, 215], [410, 178, 78, 182]];
    for (const [bx, by, bw, bh] of bldgs) {
      ctx2d.fillRect(bx, by, bw, bh);
      ctx2d.fillStyle = '#38B6FF';
      for (let wy = by + 16; wy < by + bh - 24; wy += 26) {
        ctx2d.fillRect(bx + 12, wy, bw - 24, 9);
      }
      ctx2d.fillStyle = '#1E335A';
    }

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 74, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 34, 0, Math.PI * 2);
    ctx2d.moveTo(w * 0.5 - 98, h * 0.48); ctx2d.lineTo(w * 0.5 - 42, h * 0.48);
    ctx2d.moveTo(w * 0.5 + 42, h * 0.48); ctx2d.lineTo(w * 0.5 + 98, h * 0.48);
    ctx2d.moveTo(w * 0.5, h * 0.48 - 98); ctx2d.lineTo(w * 0.5, h * 0.48 - 42);
    ctx2d.moveTo(w * 0.5, h * 0.48 + 42); ctx2d.lineTo(w * 0.5, h * 0.48 + 98);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(10,16,30,0.78)';
    ctx2d.fillRect(18, 18, w - 36, 54);
    ctx2d.fillRect(18, h - 84, w - 36, 66);

    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('1P 048200', 32, 53, 195);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('2P 039450', w - 32, 53, 195);

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACTION!  RELOAD', w * 0.5, h - 42, w - 64);

    ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
    for (let sy = 0; sy < h; sy += 8) ctx2d.fillRect(0, sy, w, 2);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.24, metalness: 0.04,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.34,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.34,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#1B1430');
    grad.addColorStop(0.5, '#6B1D3B');
    grad.addColorStop(1, '#1A2444');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = 'rgba(255,158,44,0.22)';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 92, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#181020';
    ctx2d.fillText(pal.marqueeTitle, w * 0.5 + 4, h * 0.56 + 4, w - 72);
    ctx2d.fillStyle = '#FFEA75';
    ctx2d.fillText(pal.marqueeTitle, w * 0.5, h * 0.56, w - 72);

    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillText('OPTICAL LIGHT GUN SHOOTER', w * 0.5, h * 0.82, w - 80);
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.22, metalness: 0.05,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.90 : 0.36,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.36,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.90
  });

  const matSideArtDecal = makeCanvasDecal('mat_side_art_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C2230';
    ctx2d.beginPath();
    ctx2d.moveTo(24, 30); ctx2d.lineTo(w - 24, 80); ctx2d.lineTo(w - 36, h - 40); ctx2d.lineTo(24, h - 90);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFCA3A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 68, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, 20, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('TARGET LOCK', w * 0.5, h * 0.78, w - 72);
  }, { width: 256, height: 384, roughness: 0.46, metalness: 0.06 });

  const matControlDecal = makeCanvasDecal('mat_control_strip_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C212C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillText('AIM AT SCREEN  •  STEP PEDAL TO COVER', w * 0.5, h * 0.62, w - 40);
  }, { width: 512, height: 96, roughness: 0.44, metalness: 0.08 });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E222B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#1E222B';
    ctx2d.fillText('CAUTION: HIGH VOLTAGE', w * 0.5, h * 0.44, w - 40);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CRT SERVICE DOOR • 120V/240V', w * 0.5, h * 0.74, w - 40);
  }, { width: 384, height: 144, roughness: 0.54, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_crisis;
    const gHex = rHex(applied.accentColor, p.glow);
    const mHex = rHex(applied.accentColor, p.molding);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_trim) matByName.mat_cab_trim.color.set(p.trim);
    if (matByName.mat_cab_molding) matByName.mat_cab_molding.color.set(mHex);
    if (matByName.mat_cab_metal) matByName.mat_cab_metal.color.set(p.metal);
    if (matByName.mat_cab_dark_metal) matByName.mat_cab_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_cab_hazard) matByName.mat_cab_hazard.color.set(p.hazard);
    if (matByName.mat_gun_p1) matByName.mat_gun_p1.color.set(p.gun1);
    if (matByName.mat_gun_p2) matByName.mat_gun_p2.color.set(p.gun2);
    if (matByName.mat_cab_glow) {
      matByName.mat_cab_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cab_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_cab_glow, gHex, 1.45);
    }
    if (matByName.mat_coin_light) {
      setDayEmissive(matByName.mat_coin_light, '#FF5B36', 0.22);
      setNightEmissive(matByName.mat_coin_light, '#FF5B36', 1.25);
    }
    if (matByName.mat_crt_screen_decal) {
      setDayEmissive(matByName.mat_crt_screen_decal, '#FFFFFF', 0.34);
      setNightEmissive(matByName.mat_crt_screen_decal, '#FFFFFF', 0.85);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFFFFF', 0.36);
      setNightEmissive(matByName.mat_marquee_decal, '#FFFFFF', 0.90);
    }
  });

  // 1. Sculpted Side Cheek Panels & T-Molding Edge Trim
  const sideProfile2D = [
    [L.rearZ, L.footH],
    [L.lowerFrontZ, L.footH],
    [L.lowerFrontZ, 0.72 * S],
    [L.deckFrontZ, 0.78 * S],
    [L.deckFrontZ, 0.93 * S],
    [0.24 * S, 0.98 * S],
    [0.16 * S, 1.48 * S],
    [0.36 * S, 1.56 * S],
    [0.32 * S, 1.85 * S],
    [0.20 * S, L.roofY],
    [L.rearZ, 1.84 * S]
  ];
  const sidePanelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideProfile2D, L.sideThick, 0.009 * S, {
    axis: 'x', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
  }));

  const moldingPts = [
    [0, L.footH + 0.02 * S, L.lowerFrontZ + 0.006 * S],
    [0, 0.72 * S, L.lowerFrontZ + 0.006 * S],
    [0, 0.78 * S, L.deckFrontZ + 0.006 * S],
    [0, 0.93 * S, L.deckFrontZ + 0.006 * S],
    [0, 0.98 * S, 0.246 * S],
    [0, 1.48 * S, 0.166 * S],
    [0, 1.56 * S, 0.366 * S],
    [0, 1.85 * S, 0.326 * S],
    [0, L.roofY + 0.005 * S, 0.20 * S],
    [0, 1.845 * S, L.rearZ]
  ];
  const moldingGeo = makeTaperedTube(moldingPts, 0.011 * S, 36, 8, {
    profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, 1]
  });

  const sideMeshes = [];
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const sideX = sx * (L.cabW * 0.5 - L.sideThick * 0.5);
    const sideMesh = markNamedPart(makeMesh(`cabinet_side_${tag}`, sidePanelGeo, matBody));
    sideMesh.position.set(sideX, 0, 0);
    animGroup.add(sideMesh);
    sideMeshes.push([tag, sx, sideMesh]);

    const moldMesh = makeMesh(`cabinet_tmolding_${tag}`, moldingGeo, matMolding);
    moldMesh.position.set(sideX, 0, 0);
    animGroup.add(moldMesh);
  }
  sidePanelGeo.dispose();
  moldingGeo.dispose();

  mountSurfaceDecal('side_art_l', sideMeshes[0][2], matSideArtDecal, [0.46 * S, 0.64 * S], {
    face: '+x', offsetUV: [-0.04 * S, -0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('side_art_r', sideMeshes[1][2], matSideArtDecal, [0.46 * S, 0.64 * S], {
    face: '-x', offsetUV: [0.04 * S, -0.06 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 2. Plinth, Leveling Feet & Hollow Lower Coin Tower
  const plinthGeo = makeRoundedBox(L.innerW + 0.012 * S, L.plinthH, L.lowerD - 0.03 * S, 0.012 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('cabinet_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, L.lowerCenterZ - 0.01 * S);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.044 * S, 0.014 * S], [0.028 * S, L.footH], [0, L.footH]
  ], 12);
  for (const [fxTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [fzTag, sz] of [['f', 1], ['b', -1]]) {
      const foot = makeMesh(`cabinet_foot_${fxTag}_${fzTag}`, footGeo, matDarkMetal);
      foot.position.set(
        sx * (L.cabW * 0.5 - 0.09 * S),
        0,
        L.lowerCenterZ + sz * (L.lowerD * 0.5 - 0.09 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const lowerBayGeo = makeRecessedPanel(
    L.innerW + 0.012 * S, L.lowerH, L.lowerD,
    Math.max(0.065 * S, (L.innerW - L.coinDoorW) * 0.42),
    0.16 * S, 0.012 * S, { upAxis: '+z' }
  );
  const lowerBayMesh = markNamedPart(makeMesh('cabinet_lower_body', lowerBayGeo, matTrim));
  lowerBayMesh.position.set(0, L.lowerY, L.lowerCenterZ);
  animGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  // Interior cash box & coin chute visible when door opens
  const cashBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coinDoorW * 0.72, 0.16 * S, 0.12 * S, 0.010 * S, 1, 3.0));
  const cashBox = makeMesh('interior_cash_box', cashBoxGeo, matDarkMetal);
  cashBox.position.set(0, L.footH + L.plinthH + 0.14 * S, L.lowerFrontZ - 0.095 * S);
  animGroup.add(cashBox);
  cashBoxGeo.dispose();

  const coinChuteGeo = makeRoundedBox(0.09 * S, 0.12 * S, 0.07 * S, 0.008 * S, 1, 2.8);
  const coinChute = makeMesh('interior_coin_chute', coinChuteGeo, matMetal);
  coinChute.position.set(-0.04 * S, L.coinDoorY + 0.09 * S, L.lowerFrontZ - 0.105 * S);
  animGroup.add(coinChute);
  coinChuteGeo.dispose();

  // 3. Hinged Front Coin/Service Door (door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot', animGroup,
    [-L.coinDoorW * 0.5, L.coinDoorY, L.lowerFrontZ + 0.006 * S],
    {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 1.45, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coinDoorW, L.coinDoorH, 0.026 * S, 0.008 * S, 2, 2.8));
  const doorPanel = markNamedPart(makeMesh('coin_service_door', doorPanelGeo, matDarkMetal));
  doorPanel.position.set(L.coinDoorW * 0.5, 0, 0.008 * S);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.056 * S, 0.074 * S, 0.018 * S, 0.006 * S, 1, 2.6);
  const coinReturnGeo = makeRoundedBox(0.048 * S, 0.046 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  for (const [cIdx, cxOff] of [[1, 0.34], [2, 0.66]]) {
    const slotBtn = makeMesh(`coin_reject_btn_${cIdx}`, coinSlotGeo, matCoinLight, false);
    slotBtn.position.set(L.coinDoorW * cxOff, 0.08 * S, 0.022 * S);
    doorOffset.add(slotBtn);

    const retPocket = makeMesh(`coin_return_pocket_${cIdx}`, coinReturnGeo, matMetal);
    retPocket.position.set(L.coinDoorW * cxOff, -0.075 * S, 0.020 * S);
    doorOffset.add(retPocket);
  }
  coinSlotGeo.dispose();
  coinReturnGeo.dispose();

  const lockCyl = makeMesh('coin_door_lock', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.022 * S, 10), matMetal);
  lockCyl.rotation.x = Math.PI / 2;
  lockCyl.position.set(L.coinDoorW * 0.86, 0.02 * S, 0.022 * S);
  doorOffset.add(lockCyl);

  // 4. Cover-Action Floor Foot Pedals (pedal_1_pivot, optional pedal_2_pivot)
  const pedalXs = L.dualGunMode ? [-L.pedalSpanX, L.pedalSpanX] : [0];
  const pedalBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.042 * S, 0.25 * S, 0.010 * S, 2, 2.6));
  const pedalGuardGeo = makeRoundedBox(0.024 * S, 0.075 * S, 0.23 * S, 0.006 * S, 1, 2.8);
  const pedalPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.022 * S, 0.20 * S, 0.007 * S, 2, 2.8));
  const treadRibGeo = makeRoundedBox(0.125 * S, 0.009 * S, 0.016 * S, 0.003 * S, 1, 2.4);

  for (const [pIdx, px] of pedalXs.entries()) {
    const idx = pIdx + 1;
    const pBase = markNamedPart(makeMesh(`pedal_housing_${idx}`, pedalBaseGeo, matDarkMetal));
    pBase.position.set(px, 0.021 * S, L.lowerFrontZ + 0.115 * S);
    animGroup.add(pBase);

    for (const [gSide, gs] of [['l', 1], ['r', -1]]) {
      const guard = makeMesh(`pedal_guard_${idx}_${gSide}`, pedalGuardGeo, matHazard);
      guard.position.set(px + gs * 0.095 * S, 0.038 * S, L.lowerFrontZ + 0.115 * S);
      animGroup.add(guard);
    }

    const pedalPivot = markNamedPart(mountPivotAtLocal(
      `pedal_${idx}_pivot`, animGroup,
      [px, 0.044 * S, L.lowerFrontZ + 0.025 * S],
      {
        role: 'foot_pedal',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 22] },
        defaultOpenRatio: openAmount * 0.5
      }
    ));
    const pedalOffset = makeOffsetGroup(pedalPivot, `pedal_${idx}_offset`, {
      rot: [(0.24 - openAmount * 0.18), 0, 0]
    });

    const plate = makeMesh(`pedal_treadle_${idx}`, pedalPlateGeo, matMetal);
    plate.position.set(0, 0.012 * S, 0.10 * S);
    pedalOffset.add(plate);

    for (let r = 0; r < 4; r++) {
      const rib = makeMesh(`pedal_rib_${idx}_${r}`, treadRibGeo, matTrim);
      rib.position.set(0, 0.024 * S, (0.045 + r * 0.036) * S);
      pedalOffset.add(rib);
    }
  }
  pedalBaseGeo.dispose();
  pedalGuardGeo.dispose();
  pedalPlateGeo.dispose();
  treadRibGeo.dispose();

  // 5. Control Deck, Start Buttons, Holsters & Articulated Light Guns
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.014 * S, 0.13 * S, 0.34 * S, 0.016 * S, 2, smooth));
  const deckMesh = markNamedPart(makeMesh('cabinet_control_deck', deckGeo, matTrim));
  deckMesh.position.set(0, L.deckY, L.deckFrontZ - 0.17 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const deckTopPlateGeo = makeRoundedBox(L.innerW - 0.04 * S, 0.018 * S, 0.24 * S, 0.008 * S, 1, 2.8);
  const deckTopPlate = makeMesh('control_deck_plate', deckTopPlateGeo, matDarkMetal);
  deckTopPlate.position.set(0, L.deckY + 0.068 * S, L.deckFrontZ - 0.16 * S);
  animGroup.add(deckTopPlate);
  deckTopPlateGeo.dispose();

  mountSurfaceDecal('control_deck_strip', deckTopPlate, matControlDecal, [L.innerW - 0.09 * S, 0.095 * S], {
    face: '+y', offsetUV: [0, 0.045 * S], surfaceOffset: 0.004 * S, parent: animGroup
  });

  const btnCollarGeo = new THREE.CylinderGeometry(0.028 * S, 0.032 * S, 0.016 * S, 12);
  const btnCapGeo = new THREE.CylinderGeometry(0.021 * S, 0.023 * S, 0.018 * S, 12);
  const holsterGeo = makeRecessedPanel(0.11 * S, 0.14 * S, 0.11 * S, 0.020 * S, 0.095 * S, 0.010 * S, { upAxis: '+y' });

  const gunSlideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.056 * S, 0.24 * S, 0.009 * S, 2, 2.5));
  const gunFrameGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.21 * S, 0.007 * S, 1, 2.6);
  const gunGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.125 * S, 0.054 * S, 0.010 * S, 2, 2.4));
  const gunGuardGeo = makeRoundedBox(0.016 * S, 0.042 * S, 0.052 * S, 0.005 * S, 1, 2.4);
  const gunMuzzleGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.032 * S, 10);

  let primaryHolsterPos = [0, L.deckY + 0.05 * S, L.deckFrontZ + 0.02 * S];
  for (const [gIdx, gx] of pedalXs.entries()) {
    const idx = gIdx + 1;
    const gunMat = idx === 1 ? matGun1 : matGun2;

    // Start button on deck
    const btnX = L.dualGunMode ? gx * 0.55 : -0.16 * S;
    const btnCollar = makeMesh(`start_btn_collar_${idx}`, btnCollarGeo, matMetal);
    btnCollar.position.set(btnX, L.deckY + 0.080 * S, L.deckFrontZ - 0.08 * S);
    animGroup.add(btnCollar);
    const btnCap = makeMesh(`start_btn_cap_${idx}`, btnCapGeo, matGlow, false);
    btnCap.position.set(btnX, L.deckY + 0.090 * S, L.deckFrontZ - 0.08 * S);
    animGroup.add(btnCap);

    // Molded front gun holster
    const holsterX = L.dualGunMode ? gx * 1.15 : 0.16 * S;
    const holsterY = L.deckY - 0.02 * S;
    const holsterZ = L.deckFrontZ + 0.022 * S;
    if (idx === 1) primaryHolsterPos = [holsterX, holsterY + 0.07 * S, holsterZ];

    const holster = markNamedPart(makeMesh(`gun_holster_${idx}`, holsterGeo, matDarkMetal));
    holster.position.set(holsterX, holsterY, holsterZ);
    holster.rotation.x = 0.28;
    animGroup.add(holster);

    // Articulated Light Gun seated in holster
    const gunPivot = markNamedPart(mountPivotAtLocal(
      `gun_${idx}_pivot`, animGroup,
      [holsterX, holsterY + 0.055 * S, holsterZ + 0.015 * S],
      {
        role: 'holstered_gun',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-45, 25], y: [-30, 30] }
      }
    ));
    const gunOffset = makeOffsetGroup(gunPivot, `gun_${idx}_offset`, {
      rot: [1.18 - openAmount * 0.35, idx === 1 ? 0.08 : -0.08, 0],
      pos: [0, openAmount * 0.03 * S, openAmount * 0.02 * S]
    });

    const slide = markNamedPart(makeMesh(`light_gun_${idx}_slide`, gunSlideGeo, gunMat));
    slide.position.set(0, 0.032 * S, 0.04 * S);
    gunOffset.add(slide);

    const frame = makeMesh(`light_gun_${idx}_frame`, gunFrameGeo, matTrim);
    frame.position.set(0, -0.004 * S, 0.025 * S);
    gunOffset.add(frame);

    const grip = makeMesh(`light_gun_${idx}_grip`, gunGripGeo, matTrim);
    grip.position.set(0, -0.068 * S, -0.055 * S);
    grip.rotation.x = -0.24;
    gunOffset.add(grip);

    const tGuard = makeMesh(`light_gun_${idx}_guard`, gunGuardGeo, matDarkMetal);
    tGuard.position.set(0, -0.034 * S, 0.002 * S);
    gunOffset.add(tGuard);

    const muzzle = makeMesh(`light_gun_${idx}_muzzle`, gunMuzzleGeo, matGlow, false);
    muzzle.rotation.x = Math.PI / 2;
    muzzle.position.set(0, 0.028 * S, 0.165 * S);
    gunOffset.add(muzzle);

    // Armored tether cord curving from control apron to gun grip
    const cordPts = [
      [holsterX * 0.88, L.deckY - 0.075 * S, L.deckFrontZ - 0.04 * S],
      [holsterX * 0.94, L.deckY - 0.16 * S, L.deckFrontZ + 0.04 * S],
      [holsterX * 0.98, holsterY - 0.04 * S, holsterZ + 0.09 * S],
      [holsterX, holsterY + 0.035 * S, holsterZ + 0.065 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.011 * S, 18, 8, { profile: 'round' });
    const cordMesh = makeMesh(`gun_tether_cord_${idx}`, cordGeo, matDarkMetal);
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }
  btnCollarGeo.dispose(); btnCapGeo.dispose(); holsterGeo.dispose();
  gunSlideGeo.dispose(); gunFrameGeo.dispose(); gunGripGeo.dispose();
  gunGuardGeo.dispose(); gunMuzzleGeo.dispose();

  // 6. Deep Recessed CRT Monitor Bay, Bezel, Screen & Optical Sensor Pods
  const monitorGroup = makeGroup('crt_monitor_bay');
  monitorGroup.position.set(0, L.crtCenterY, L.crtCenterZ);
  monitorGroup.rotation.x = L.crtTiltX;
  animGroup.add(monitorGroup);

  const bezelW = L.innerW + 0.014 * S;
  const bezelH = 0.58 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, 0.36 * S, 0.068 * S, 0.14 * S, 0.014 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('crt_monitor_bezel', bezelGeo, matTrim));
  monitorGroup.add(bezelMesh);
  bezelGeo.dispose();

  const screenW = bezelW - 0.145 * S;
  const screenH = bezelH - 0.145 * S;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.036 * S, 0.012 * S, 2, 2.2);
  const screenBack = markNamedPart(makeMesh('crt_screen_tube', screenBackGeo, matDarkMetal));
  screenBack.position.set(0, 0, 0.052 * S);
  monitorGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('crt_screen_display', screenBack, matScreenDecal, [screenW * 0.96, screenH * 0.95], {
    face: '+z', surfaceOffset: 0.004 * S, parent: monitorGroup
  });

  const crtGlassGeo = makeRoundedBox(screenW + 0.014 * S, screenH + 0.014 * S, 0.014 * S, 0.008 * S, 2, 2.2);
  const crtGlass = makeMesh('crt_glass_shield', crtGlassGeo, matGlass, false);
  crtGlass.position.set(0, 0, 0.088 * S);
  monitorGroup.add(crtGlass);
  crtGlassGeo.dispose();

  // 4 IR optical tracking sensor pods around CRT frame
  const sensorGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  const sensorCoords = [
    [-screenW * 0.36, bezelH * 0.44], [screenW * 0.36, bezelH * 0.44],
    [-screenW * 0.36, -bezelH * 0.44], [screenW * 0.36, -bezelH * 0.44]
  ];
  for (const [sIdx, [sx, sy]] of sensorCoords.entries()) {
    const pod = makeMesh(`ir_sensor_pod_${sIdx + 1}`, sensorGeo, matDarkMetal);
    pod.position.set(sx, sy, 0.184 * S);
    monitorGroup.add(pod);
  }
  sensorGeo.dispose();

  // 7. Overhead Illuminated Marquee Lightbox, Speaker Soffit & Roof Detail
  const marqueeBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.014 * S, 0.27 * S, 0.48 * S, 0.014 * S, 2, smooth));
  const marqueeBox = markNamedPart(makeMesh('marquee_header_box', marqueeBoxGeo, matBody));
  marqueeBox.position.set(0, L.marqueeY, L.marqueeZ - 0.21 * S);
  animGroup.add(marqueeBox);
  marqueeBoxGeo.dispose();

  const marqueeFaceGeo = makeRoundedBox(L.innerW - 0.025 * S, 0.23 * S, 0.024 * S, 0.008 * S, 2, 2.6);
  const marqueeFace = markNamedPart(makeMesh('marquee_lightbox_panel', marqueeFaceGeo, matMetal));
  marqueeFace.position.set(0, L.marqueeY, L.marqueeZ + 0.082 * S);
  marqueeFace.rotation.x = -0.14;
  animGroup.add(marqueeFace);
  marqueeFaceGeo.dispose();

  mountSurfaceDecal('marquee_graphic', marqueeFace, matMarqueeDecal, [L.innerW - 0.065 * S, 0.195 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Top marquee accent trim bars
  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.010 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.8));
  for (const [tTag, ty, tz] of [['top', L.marqueeY + 0.12 * S, L.marqueeZ + 0.068 * S], ['bot', L.marqueeY - 0.12 * S, L.marqueeZ + 0.098 * S]]) {
    const bar = makeMesh(`marquee_trim_${tTag}`, trimBarGeo, matMetal);
    bar.position.set(0, ty, tz);
    animGroup.add(bar);
  }
  trimBarGeo.dispose();

  // Twin recessed stereo speakers under marquee soffit
  const speakerRingGeo = new THREE.CylinderGeometry(0.068 * S, 0.072 * S, 0.018 * S, 14);
  const speakerConeGeo = new THREE.CylinderGeometry(0.048 * S, 0.056 * S, 0.020 * S, 12);
  for (const [spTag, spX] of [['l', L.innerW * 0.27], ['r', -L.innerW * 0.27]]) {
    const ring = makeMesh(`speaker_ring_${spTag}`, speakerRingGeo, matDarkMetal);
    ring.position.set(spX, L.marqueeY - 0.142 * S, L.marqueeZ - 0.04 * S);
    animGroup.add(ring);
    const cone = makeMesh(`speaker_grille_${spTag}`, speakerConeGeo, matTrim);
    cone.position.set(spX, L.marqueeY - 0.146 * S, L.marqueeZ - 0.04 * S);
    animGroup.add(cone);
  }
  speakerRingGeo.dispose();
  speakerConeGeo.dispose();

  // Top roof service plate & recessed handles (top-down polish)
  const roofCapGeo = makeRoundedBox(L.innerW - 0.06 * S, 0.026 * S, 0.44 * S, 0.010 * S, 2, 2.6);
  const roofCap = markNamedPart(makeMesh('cabinet_roof_cap', roofCapGeo, matDarkMetal));
  roofCap.position.set(0, L.roofY - 0.012 * S, -0.08 * S);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const roofVentGeo = makeRoundedBox(L.innerW * 0.62, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  for (let v = 0; v < 4; v++) {
    const slat = makeMesh(`roof_vent_slat_${v}`, roofVentGeo, matTrim);
    slat.position.set(0, L.roofY + 0.005 * S, (-0.22 + v * 0.042) * S);
    animGroup.add(slat);
  }
  roofVentGeo.dispose();

  // 8. Rear Spine, Cooling Louvers, Service Hatch & Power Cord (back-3/4 polish)
  const rearUpperGeo = makeRoundedBox(L.innerW + 0.012 * S, 1.08 * S, 0.042 * S, 0.010 * S, 2, 2.6);
  const rearUpper = markNamedPart(makeMesh('cabinet_rear_backboard', rearUpperGeo, matTrim));
  rearUpper.position.set(0, 1.28 * S, L.rearZ + 0.022 * S);
  animGroup.add(rearUpper);
  rearUpperGeo.dispose();

  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.78, 0.56 * S, 0.024 * S, 0.008 * S, 2, 2.8));
  const rearHatch = makeMesh('rear_service_hatch', rearHatchGeo, matDarkMetal);
  rearHatch.position.set(0, 0.68 * S, L.rearZ - 0.006 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  mountSurfaceDecal('rear_voltage_plate', rearHatch, matRearPlateDecal, [0.28 * S, 0.11 * S], {
    face: '-z', offsetUV: [0, 0.15 * S], surfaceOffset: 0.004 * S, parent: animGroup
  });

  const rearVentGeo = makeRoundedBox(L.innerW * 0.70, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let rv = 0; rv < 5; rv++) {
    const rSlat = makeMesh(`rear_louver_${rv}`, rearVentGeo, matDarkMetal);
    rSlat.position.set(0, (1.32 + rv * 0.048) * S, L.rearZ - 0.006 * S);
    animGroup.add(rSlat);
  }
  rearVentGeo.dispose();

  const rearHandleStrut = makeStrutBetween(
    'rear_transport_bar',
    [-L.innerW * 0.34, 1.12 * S, L.rearZ - 0.036 * S],
    [L.innerW * 0.34, 1.12 * S, L.rearZ - 0.036 * S],
    0.013 * S, matMetal, { embed: 0.008 * S, parent: animGroup }
  );
  if (rearHandleStrut) {
    for (const [hbTag, hbx] of [['l', -L.innerW * 0.32], ['r', L.innerW * 0.32]]) {
      makeStrutBetween(
        `rear_bar_bracket_${hbTag}`,
        [hbx, 1.12 * S, L.rearZ + 0.015 * S],
        [hbx, 1.12 * S, L.rearZ - 0.036 * S],
        0.012 * S, matDarkMetal, { embed: 0.008 * S, parent: animGroup }
      );
    }
  }

  const powerCordPts = [
    [-L.innerW * 0.24, 0.26 * S, L.rearZ + 0.005 * S],
    [-L.innerW * 0.22, 0.16 * S, L.rearZ - 0.055 * S],
    [-L.innerW * 0.12, 0.09 * S, L.rearZ - 0.045 * S],
    [-L.innerW * 0.06, 0.14 * S, L.rearZ - 0.012 * S]
  ];
  const powerCordGeo = makeTaperedTube(powerCordPts, 0.010 * S, 16, 8, { profile: 'round' });
  animGroup.add(makeMesh('rear_power_cord', powerCordGeo, matTrim));
  powerCordGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.coinDoorY - 0.02 * S, L.lowerFrontZ - 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofY + 0.005 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, primaryHolsterPos, [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.innerW * 0.34, L.deckY + 0.08 * S, L.deckFrontZ - 0.16 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([lowerBayMesh, marqueeBox, bezelMesh, deckMesh], {
    name: 'col_cabinet_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_pedal_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, 0.045 * S, L.lowerFrontZ + 0.12 * S],
    halfExtents: [L.cabW * 0.44, 0.045 * S, 0.13 * S],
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