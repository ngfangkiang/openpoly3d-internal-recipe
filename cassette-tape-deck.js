// Asset: cassette_tape_deck | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cassette_tape_deck',
  name: 'Retro Cassette Tape Deck',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_audio_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'cassette', 'tape_deck', 'hifi', 'audio', 'electronics', 'vintage', '80s'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed cassette bay for swappable mixtapes or status VFX',
    top_stack: 'Top center of the deck housing for stacking amplifiers, turntables, or loose tapes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_walnut',
      options: ['silver_walnut', 'matte_black_studio', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.96,
      step: 0.04
    },
    hasCassetteTape: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodCheeks: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Silver Walnut Hi-Fi Deck',
      values: { colorway: 'silver_walnut', accentColor: '', deckWidth: 0.78, hasCassetteTape: true, hasWoodCheeks: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Studio Deck',
      values: { colorway: 'matte_black_studio', accentColor: '', deckWidth: 0.64, hasCassetteTape: false, hasWoodCheeks: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Audiophile Master Deck',
      values: { colorway: 'champagne_gold', accentColor: '', deckWidth: 0.96, hasCassetteTape: true, hasWoodCheeks: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Recording Session',
      values: { colorway: 'matte_black_studio', accentColor: '#00E5FF', deckWidth: 0.82, hasCassetteTape: true, hasWoodCheeks: false, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Bay Rack Unit',
      values: { colorway: 'silver_walnut', accentColor: '#FF3B6B', deckWidth: 0.88, hasCassetteTape: false, hasWoodCheeks: true, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'retro_mixtape_cassette',
    'vintage_vinyl_turntable',
    'bookshelf_studio_speaker',
    'analog_equalizer_amp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_walnut', 'matte_black_studio', 'champagne_gold'], 'silver_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.64, 0.96, 0.78);
  const hasCassetteTape = options.hasCassetteTape !== undefined ? Boolean(options.hasCassetteTape) : true;
  const hasWoodCheeks = options.hasWoodCheeks !== undefined ? Boolean(options.hasWoodCheeks) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasCassetteTape, hasWoodCheeks, openAmount, nightMode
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
    silver_walnut: {
      chassis: '#353B44',
      faceplate: '#C4CCD4',
      wood: '#8A5630',
      hardware: '#DCE2E8',
      darkTrim: '#2A2F37',
      cassette: '#2D3138',
      stripe: '#E05A2B',
      led: '#FF9E2C',
      vuGlow: '#FFAA3B'
    },
    matte_black_studio: {
      chassis: '#262B32',
      faceplate: '#3E4550',
      wood: '#4A3328',
      hardware: '#B4BECA',
      darkTrim: '#1D2127',
      cassette: '#F0EBE0',
      stripe: '#C93B4B',
      led: '#00E5FF',
      vuGlow: '#3CE8FF'
    },
    champagne_gold: {
      chassis: '#453E38',
      faceplate: '#D4BE96',
      wood: '#6B3824',
      hardware: '#E0C882',
      darkTrim: '#2E2A26',
      cassette: '#36322E',
      stripe: '#2F6FD6',
      led: '#FFB84D',
      vuGlow: '#FFC45E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_walnut;
  const ledHex = resolveHex(accentColor, pal.led);
  const vuGlowHex = resolveHex(accentColor, pal.vuGlow);

  const S = 1.0;
  const deckW = deckWidth * S;
  const deckH = 0.28 * S;
  const deckD = 0.44 * S;
  const footH = 0.032 * S;
  const cheekW = hasWoodCheeks ? 0.030 * S : 0.012 * S;
  const bodyW = deckW - cheekW * 2;
  const faceThick = 0.024 * S;
  const chassisCenterY = footH + deckH * 0.5;
  const chassisTopY = footH + deckH;
  const frontFaceZ = deckD * 0.5;
  const backFaceZ = -deckD * 0.5;

  const bayW = bodyW * 0.42;
  const bayH = deckH * 0.60;
  const bayD = 0.044 * S;
  const bayRecessD = 0.030 * S;
  const bayX = -bodyW * 0.24;
  const bayY = footH + deckH * 0.59;
  const bayZ = frontFaceZ + 0.014 * S;
  const bayInnerBackZ = bayZ + bayD * 0.5 - bayRecessD;
  const bayFrontRimZ = bayZ + bayD * 0.5;

  const meterW = bodyW * 0.40;
  const meterH = deckH * 0.34;
  const meterD = 0.028 * S;
  const meterRecessD = 0.016 * S;
  const meterX = bodyW * 0.24;
  const meterY = footH + deckH * 0.69;
  const meterZ = frontFaceZ + 0.010 * S;
  const meterInnerBackZ = meterZ + meterD * 0.5 - meterRecessD;

  const rReel = Math.min(bayW, bayH) * 0.16;
  const rKnob = 0.028 * S;
  const rFoot = 0.036 * S;
  const rJack = 0.011 * S;

  const L = strictLayout({
    S, deckW, deckH, deckD, footH, cheekW, bodyW, faceThick,
    chassisCenterY, chassisTopY, frontFaceZ, backFaceZ,
    bayW, bayH, bayD, bayRecessD, bayX, bayY, bayZ, bayInnerBackZ, bayFrontRimZ,
    meterW, meterH, meterD, meterRecessD, meterX, meterY, meterZ, meterInnerBackZ,
    rReel, rKnob, rFoot, rJack
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matChassis = makeMat('mat_deck_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.72, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFaceplate = makeMat('mat_deck_faceplate', 'secondary_trim', {
    color: pal.faceplate, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matWood = makeMat('mat_deck_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matHardware = makeMat('mat_deck_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDarkTrim = makeMat('mat_deck_dark_trim', 'primary_surface', {
    color: pal.darkTrim, roughness: 0.62, metalness: 0.22
  });
  const matRubber = makeMat('mat_deck_rubber', 'stone_mineral', {
    color: '#252930', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_deck_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matCassette = makeMat('mat_cassette_shell', 'cloth_accent', {
    color: pal.cassette, roughness: 0.44, metalness: 0.05
  });
  const matTapeOxide = makeMat('mat_tape_oxide', 'secondary_trim', {
    color: '#3B281E', roughness: 0.38, metalness: 0.18
  });
  const matRecRed = makeMat('mat_rec_accent', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.06
  });
  const matRcaWhite = makeMat('mat_rca_white', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.45, metalness: 0.04
  });
  const matLed = makeMat('mat_deck_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matVuDecal = makeCanvasDecal('mat_vu_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#23272E';
    ctx2d.fillRect(0, 0, w, 16);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillRect(w * 0.5 - 6, 0, 12, h);

    for (const sideIdx of [0, 1]) {
      const cx = sideIdx === 0 ? w * 0.25 : w * 0.75;
      const cy = h * 0.92;
      const rad = h * 0.68;

      ctx2d.strokeStyle = '#23272E';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, Math.PI * 1.18, Math.PI * 1.66);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, Math.PI * 1.66, Math.PI * 1.84);
      ctx2d.stroke();

      for (let t = 0; t <= 8; t++) {
        const ang = Math.PI * (1.18 + (t / 8) * 0.66);
        const rIn = rad - (t % 2 === 0 ? 14 : 9);
        ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#23272E';
        ctx2d.lineWidth = t % 2 === 0 ? 3.5 : 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
        ctx2d.lineTo(cx + Math.cos(ang) * (rad + 3), cy + Math.sin(ang) * (rad + 3));
        ctx2d.stroke();
      }

      const needleAng = sideIdx === 0 ? Math.PI * 1.54 : Math.PI * 1.62;
      ctx2d.strokeStyle = '#1B1E24';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 10);
      ctx2d.lineTo(cx + Math.cos(needleAng) * (rad + 6), cy + Math.sin(needleAng) * (rad + 6));
      ctx2d.stroke();

      ctx2d.fillStyle = '#23272E';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(sideIdx === 0 ? 'VU  L' : 'VU  R', cx, h * 0.68, w * 0.38);

      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('-20   -7   -3    0   +3', cx, h * 0.27, w * 0.40);
    }
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.35, metalness: 0.04,
    emissive: vuGlowHex, emissiveIntensity: nightMode ? 0.95 : 0.14,
    dayEmissive: vuGlowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: vuGlowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matCassetteLabel = makeCanvasDecal('mat_cassette_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(0, 0, w, h * 0.28);
    ctx2d.fillStyle = '#2A2F37';
    ctx2d.fillRect(0, h * 0.28, w, 6);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SIDE A  ·  STEREO MIX', 24, h * 0.19, w - 130);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('C-90', w - 24, h * 0.19, 96);

    ctx2d.strokeStyle = '#C8B99B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.48);
    ctx2d.lineTo(w - 24, h * 0.48);
    ctx2d.moveTo(24, h * 0.66);
    ctx2d.lineTo(w - 24, h * 0.66);
    ctx2d.stroke();

    ctx2d.fillStyle = '#2A2F37';
    ctx2d.fillRect(w * 0.24, h * 0.56, w * 0.52, h * 0.30);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.24, h * 0.56, w * 0.52, h * 0.30);
  }, { width: 512, height: 256, transparent: false, roughness: 0.62, metalness: 0.02 });

  const matBackPlateDecal = makeCanvasDecal('mat_back_io_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA5B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL RD-84  STEREO CASSETTE DECK', 28, 52, w - 56);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('LINE IN (L/R)      LINE OUT (L/R)      AC 240V 50Hz', 28, h - 32, w - 56);
  }, { width: 512, height: 192, transparent: false, roughness: 0.58, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_walnut;
    const lHex = rHex(applied.accentColor, p.led);
    const vHex = rHex(applied.accentColor, p.vuGlow);
    if (matByName.mat_deck_chassis) matByName.mat_deck_chassis.color.set(p.chassis);
    if (matByName.mat_deck_faceplate) matByName.mat_deck_faceplate.color.set(p.faceplate);
    if (matByName.mat_deck_wood) matByName.mat_deck_wood.color.set(p.wood);
    if (matByName.mat_deck_hardware) matByName.mat_deck_hardware.color.set(p.hardware);
    if (matByName.mat_deck_dark_trim) matByName.mat_deck_dark_trim.color.set(p.darkTrim);
    if (matByName.mat_cassette_shell) matByName.mat_cassette_shell.color.set(p.cassette);
    if (matByName.mat_deck_led) {
      matByName.mat_deck_led.color.set(lHex);
      setDayEmissive(matByName.mat_deck_led, lHex, 0.24);
      setNightEmissive(matByName.mat_deck_led, lHex, 1.45);
    }
    if (matByName.mat_vu_meter_decal) {
      setDayEmissive(matByName.mat_vu_meter_decal, vHex, 0.14);
      setNightEmissive(matByName.mat_vu_meter_decal, vHex, 0.95);
    }
  });

  // --- Primary Chassis & Faceplate ---
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.deckH, L.deckD - L.faceThick, 0.012 * S, 2, smoothVal));
  const chassisMesh = markNamedPart(makeMesh('deck_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.chassisCenterY, -L.faceThick * 0.5);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const faceplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.006 * S, L.deckH - 0.006 * S, L.faceThick, 0.008 * S, 2, smoothVal));
  const faceplateMesh = markNamedPart(makeMesh('deck_faceplate', faceplateGeo, matFaceplate));
  faceplateMesh.position.set(0, L.chassisCenterY, L.frontFaceZ - L.faceThick * 0.5);
  animGroup.add(faceplateMesh);
  faceplateGeo.dispose();

  // --- Side Cheeks or Rack-Mount Ears (Structure Knob) ---
  if (hasWoodCheeks) {
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.deckH + 0.010 * S, L.deckD + 0.010 * S, 0.009 * S, 2, 2.35));
    const screwGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.008 * S, 8);
    screwGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cheek = markNamedPart(makeMesh(`deck_wood_cheek_${sideTag}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.bodyW * 0.5 + L.cheekW * 0.5 - 0.004 * S), L.chassisCenterY, 0);
      animGroup.add(cheek);

      for (const [si, sy, sz] of [[1, 0.34, 0.36], [2, -0.34, 0.36], [3, 0.34, -0.36], [4, -0.34, -0.36]]) {
        const sc = makeMesh(`cheek_screw_${sideTag}_${si}`, screwGeo, matHardware, false);
        sc.position.set(sx * (L.bodyW * 0.5 + L.cheekW - 0.002 * S), L.chassisCenterY + sy * L.deckH, sz * L.deckD);
        animGroup.add(sc);
      }
    }
    cheekGeo.dispose();
    screwGeo.dispose();
  } else {
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.deckH - 0.008 * S, 0.014 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const ear = markNamedPart(makeMesh(`deck_rack_ear_${sideTag}`, earGeo, matDarkTrim));
      ear.position.set(sx * (L.bodyW * 0.5 + 0.018 * S), L.chassisCenterY, L.frontFaceZ - 0.010 * S);
      animGroup.add(ear);

      const handleGeo = makeTaperedTube([
        [sx * (L.bodyW * 0.5 + 0.018 * S), L.chassisCenterY + 0.072 * S, L.frontFaceZ - 0.004 * S],
        [sx * (L.bodyW * 0.5 + 0.018 * S), L.chassisCenterY + 0.072 * S, L.frontFaceZ + 0.034 * S],
        [sx * (L.bodyW * 0.5 + 0.018 * S), L.chassisCenterY - 0.072 * S, L.frontFaceZ + 0.034 * S],
        [sx * (L.bodyW * 0.5 + 0.018 * S), L.chassisCenterY - 0.072 * S, L.frontFaceZ - 0.004 * S]
      ], 0.009 * S, 14, 8, { profile: 'round' });
      const handle = makeMesh(`deck_rack_handle_${sideTag}`, handleGeo, matHardware);
      animGroup.add(handle);
      handleGeo.dispose();
    }
    earGeo.dispose();
  }

  // --- 4 Isolation Feet ---
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.90, 0],
    [L.rFoot, L.footH * 0.25],
    [L.rFoot * 0.96, L.footH * 0.80],
    [L.rFoot * 0.82, L.footH],
    [0, L.footH]
  ], 16);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.65],
    [L.rFoot * 1.03, L.footH * 0.65],
    [L.rFoot * 1.03, L.footH * 0.92],
    [0, L.footH * 0.92]
  ], 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.bodyW * 0.5 - 0.068 * S);
      const fz = sz * (L.deckD * 0.5 - 0.068 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`deck_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const collar = makeMesh(`deck_foot_collar_${tag}`, footCollarGeo, matHardware, false);
      collar.position.set(fx, 0, fz);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // --- Recessed Cassette Bay & Internal Tape Transport ---
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.015 * S, L.bayRecessD, 0.005 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('cassette_bay_recess', bayGeo, matDarkTrim));
  bayMesh.position.set(L.bayX, L.bayY, L.bayZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const headBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.34, 0.024 * S, 0.020 * S, 0.004 * S, 1, 2.8));
  const headBlock = makeMesh('tape_head_block', headBlockGeo, matHardware);
  headBlock.position.set(L.bayX, L.bayY - L.bayH * 0.33, L.bayInnerBackZ + 0.010 * S);
  animGroup.add(headBlock);
  headBlockGeo.dispose();

  const rollerGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 12);
  rollerGeo.rotateX(Math.PI * 0.5);
  const pinchRoller = makeMesh('tape_pinch_roller', rollerGeo, matRubber, false);
  pinchRoller.position.set(L.bayX + L.bayW * 0.24, L.bayY - L.bayH * 0.32, L.bayInnerBackZ + 0.011 * S);
  animGroup.add(pinchRoller);
  rollerGeo.dispose();

  // --- Rotary Tape Spindles (Left & Right Reels) ---
  const hubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(6, L.rReel * 0.44, L.rReel * 0.28, 0.48),
    0.014 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  ));
  const spoolGeo = new THREE.CylinderGeometry(L.rReel * 0.88, L.rReel * 0.88, 0.010 * S, 18);
  spoolGeo.rotateX(Math.PI * 0.5);

  for (const [rTag, rSign, spoolScale] of [['l', -1, 1.05], ['r', 1, 0.82]]) {
    const reelPivot = markNamedPart(mountPivotAtLocal(`reel_${rTag}_pivot`, animGroup, [
      L.bayX + rSign * L.bayW * 0.22,
      L.bayY + 0.006 * S,
      L.bayInnerBackZ + 0.009 * S
    ], {
      role: 'tape_reel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-360, 360] },
      idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));

    const hub = makeMesh(`reel_hub_${rTag}`, hubGeo, matHardware, false);
    reelPivot.add(hub);

    if (hasCassetteTape) {
      const spool = makeMesh(`reel_tape_spool_${rTag}`, spoolGeo, matTapeOxide, false);
      spool.scale.set(spoolScale, spoolScale, 1);
      spool.position.set(0, 0, 0.003 * S);
      reelPivot.add(spool);
    }
  }
  hubGeo.dispose();
  spoolGeo.dispose();

  // --- Articulated Front Cassette Door (`door_l_pivot`) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    L.bayX,
    L.bayY - L.bayH * 0.5 + 0.008 * S,
    L.bayFrontRimZ + 0.003 * S
  ], {
    role: 'cassette_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 48] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [openAmount * 0.78, 0, 0] });

  const frameThick = 0.014 * S;
  const frameDepth = 0.016 * S;
  const doorH = L.bayH - 0.008 * S;
  const doorW = L.bayW - 0.008 * S;

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, frameThick, frameDepth, 0.004 * S, 1, 2.8));
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, doorH - frameThick * 1.6, frameDepth, 0.004 * S, 1, 2.8));

  const doorBotBar = markNamedPart(makeMesh('cassette_door_bot', hBarGeo, matFaceplate));
  doorBotBar.position.set(0, frameThick * 0.5, frameDepth * 0.5);
  doorOffset.add(doorBotBar);

  const doorTopBar = markNamedPart(makeMesh('cassette_door_top', hBarGeo, matFaceplate));
  doorTopBar.position.set(0, doorH - frameThick * 0.5, frameDepth * 0.5);
  doorOffset.add(doorTopBar);

  for (const sx of [-1, 1]) {
    const vBar = makeMesh(`cassette_door_side_${sx > 0 ? 'l' : 'r'}`, vBarGeo, matFaceplate);
    vBar.position.set(sx * (doorW * 0.5 - frameThick * 0.5), doorH * 0.5, frameDepth * 0.5);
    doorOffset.add(vBar);
  }
  hBarGeo.dispose();
  vBarGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorW - frameThick * 1.8, doorH - frameThick * 1.8, 0.005 * S, 0.002 * S, 1, 3.0);
  const doorGlass = markNamedPart(makeMesh('cassette_door_glass', doorGlassGeo, matGlass, false));
  doorGlass.position.set(0, doorH * 0.5, frameDepth * 0.55);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW * 0.45, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.8));
  const doorLip = makeMesh('cassette_door_pull', doorLipGeo, matHardware);
  doorLip.position.set(0, doorH + 0.002 * S, frameDepth * 0.85);
  doorOffset.add(doorLip);
  doorLipGeo.dispose();

  if (hasCassetteTape) {
    const casW = doorW * 0.82;
    const casH = doorH * 0.72;
    const casD = 0.014 * S;
    const casGeo = bakeConvexEdgeHighlight(makeRoundedBox(casW, casH, casD, 0.004 * S, 1, 2.8));
    const casMesh = markNamedPart(makeMesh('cassette_tape_shell', casGeo, matCassette));
    casMesh.position.set(0, doorH * 0.48, -casD * 0.5 - 0.003 * S);
    doorOffset.add(casMesh);
    casGeo.dispose();

    const trapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-casW * 0.34, 0], [casW * 0.34, 0], [casW * 0.28, 0.022 * S], [-casW * 0.28, 0.022 * S]
    ], casD + 0.004 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
    const casTrap = makeMesh('cassette_tape_ridge', trapGeo, matCassette, false);
    casTrap.position.set(0, doorH * 0.48 - casH * 0.5, -casD * 0.5 - 0.003 * S);
    doorOffset.add(casTrap);
    trapGeo.dispose();

    mountSurfaceDecal('cassette_tape_label', casMesh, matCassetteLabel, [casW * 0.86, casH * 0.66], {
      face: '+z',
      offsetUV: [0, 0.006 * S],
      surfaceOffset: 0.003 * S,
      parent: doorOffset
    });
  }

  // --- Mechanical Transport Piano Keys ---
  const keyCount = 6;
  const keySpanW = L.bayW * 0.94;
  const keyStep = keySpanW / keyCount;
  const keyW = keyStep * 0.78;
  const keyH = 0.026 * S;
  const keyD = 0.032 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.004 * S, 1, 2.8));
  const keyNames = ['key_rec', 'key_rew', 'key_play', 'key_ff', 'key_stop', 'key_eject'];
  for (let ki = 0; ki < keyCount; ki++) {
    const kx = L.bayX - keySpanW * 0.5 + keyStep * (ki + 0.5);
    const kMat = ki === 0 ? matRecRed : (ki === 5 ? matHardware : matDarkTrim);
    const keyMesh = makeMesh(keyNames[ki], keyGeo, kMat);
    keyMesh.position.set(kx, L.footH + L.deckH * 0.14, L.frontFaceZ + keyD * 0.34);
    keyMesh.rotation.x = 0.10;
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // --- Recessed Analog VU Meter Bay & Glass ---
  const vuBayGeo = makeRecessedPanel(L.meterW, L.meterH, L.meterD, 0.011 * S, L.meterRecessD, 0.004 * S, { upAxis: '+z' });
  const vuBayMesh = markNamedPart(makeMesh('vu_meter_bay', vuBayGeo, matDarkTrim));
  vuBayMesh.position.set(L.meterX, L.meterY, L.meterZ);
  animGroup.add(vuBayMesh);
  vuBayGeo.dispose();

  const vuBackPlateGeo = makeRoundedBox(L.meterW - 0.024 * S, L.meterH - 0.024 * S, 0.006 * S, 0.002 * S, 1, 3.0);
  const vuBackPlate = makeMesh('vu_meter_backing', vuBackPlateGeo, matDarkTrim, false);
  vuBackPlate.position.set(L.meterX, L.meterY, L.meterInnerBackZ + 0.003 * S);
  animGroup.add(vuBackPlate);
  vuBackPlateGeo.dispose();

  mountSurfaceDecal('vu_meter_face_decal', vuBackPlate, matVuDecal, [L.meterW - 0.028 * S, L.meterH - 0.028 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const vuGlassGeo = makeRoundedBox(L.meterW - 0.022 * S, L.meterH - 0.022 * S, 0.004 * S, 0.002 * S, 1, 3.0);
  const vuGlass = markNamedPart(makeMesh('vu_meter_glass', vuGlassGeo, matGlass, false));
  vuGlass.position.set(L.meterX, L.meterY, L.meterZ + L.meterD * 0.5 - 0.004 * S);
  animGroup.add(vuGlass);
  vuGlassGeo.dispose();

  // --- Rotary Volume Knob (`knob_vol_pivot`), Balance Knob, Switches & LEDs ---
  const knobVolPivot = markNamedPart(mountPivotAtLocal('knob_vol_pivot', animGroup, [
    L.meterX + L.meterW * 0.28,
    L.footH + L.deckH * 0.25,
    L.frontFaceZ + 0.002 * S
  ], {
    role: 'rotary_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob, 0],
    [L.rKnob, 0.024 * S],
    [L.rKnob * 0.88, 0.032 * S],
    [0, 0.032 * S]
  ], 20);
  knobGeo.rotateX(Math.PI * 0.5);
  const knobVol = makeMesh('knob_volume_dial', knobGeo, matHardware);
  knobVolPivot.add(knobVol);

  const notchGeo = makeRoundedBox(0.005 * S, L.rKnob * 0.55, 0.006 * S, 0.0015 * S, 1, 2.8);
  const knobNotch = makeMesh('knob_volume_notch', notchGeo, matDarkTrim, false);
  knobNotch.position.set(0, L.rKnob * 0.45, 0.031 * S);
  knobVolPivot.add(knobNotch);
  notchGeo.dispose();

  const knobBal = makeMesh('knob_balance_dial', knobGeo, matHardware);
  knobBal.scale.set(0.76, 0.76, 0.85);
  knobBal.position.set(L.meterX - L.meterW * 0.02, L.footH + L.deckH * 0.25, L.frontFaceZ + 0.002 * S);
  animGroup.add(knobBal);
  knobGeo.dispose();

  const swBaseGeo = new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.010 * S, 10);
  swBaseGeo.rotateX(Math.PI * 0.5);
  const swBatGeo = makeLatheProfile([
    [0, 0], [0.004 * S, 0], [0.006 * S, 0.024 * S], [0.003 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  swBatGeo.rotateX(Math.PI * 0.5);

  for (const [si, sxOff, tiltX] of [[1, -L.meterW * 0.36, -0.25], [2, -L.meterW * 0.22, 0.22]]) {
    const swBase = makeMesh(`toggle_base_${si}`, swBaseGeo, matHardware, false);
    swBase.position.set(L.meterX + sxOff, L.footH + L.deckH * 0.25, L.frontFaceZ + 0.004 * S);
    animGroup.add(swBase);
    const swBat = makeMesh(`toggle_bat_${si}`, swBatGeo, matHardware, false);
    swBat.position.set(L.meterX + sxOff, L.footH + L.deckH * 0.25, L.frontFaceZ + 0.006 * S);
    swBat.rotation.x = tiltX;
    animGroup.add(swBat);
  }
  swBaseGeo.dispose();
  swBatGeo.dispose();

  // Headphone 6.35mm Jack
  const hpRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 8, 14);
  const hpRing = makeMesh('headphone_jack_ring', hpRingGeo, matHardware, false);
  hpRing.position.set(L.meterX - L.meterW * 0.36, L.footH + L.deckH * 0.42, L.frontFaceZ + 0.004 * S);
  animGroup.add(hpRing);
  hpRingGeo.dispose();

  // Power & Peak Indicator LEDs (Localized <= 10% Emissive)
  const ledGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const pwrLed = markNamedPart(makeMesh('power_indicator_led', ledGeo, matLed, false));
  pwrLed.position.set(L.meterX + L.meterW * 0.40, L.footH + L.deckH * 0.44, L.frontFaceZ + 0.004 * S);
  animGroup.add(pwrLed);

  for (let pi = 0; pi < 3; pi++) {
    const pkLed = makeMesh(`peak_led_${pi + 1}`, ledGeo, pi === 2 ? matRecRed : matLed, false);
    pkLed.scale.set(0.75, 0.75, 0.75);
    pkLed.position.set(L.meterX - L.meterW * 0.14 + pi * 0.022 * S, L.footH + L.deckH * 0.44, L.frontFaceZ + 0.004 * S);
    animGroup.add(pkLed);
  }
  ledGeo.dispose();

  // --- Top-Down Detail: Ventilation Louver Grille ---
  const ventFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.74, 0.008 * S, L.deckD * 0.34, 0.003 * S, 1, 2.8));
  const ventFrame = markNamedPart(makeMesh('top_vent_frame', ventFrameGeo, matDarkTrim));
  ventFrame.position.set(0, L.chassisTopY + 0.002 * S, -L.deckD * 0.14);
  animGroup.add(ventFrame);
  ventFrameGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW * 0.68, 0.006 * S, 0.012 * S, 0.002 * S, 1, 2.8);
  for (let vi = 0; vi < 5; vi++) {
    const slat = makeMesh(`top_vent_slat_${vi + 1}`, slatGeo, matChassis, false);
    slat.position.set(0, L.chassisTopY + 0.006 * S, -L.deckD * 0.25 + vi * 0.026 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // --- Back-3/4 Detail: Rear I/O Silkscreen Plate, RCA Jacks & AC Inlet ---
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, L.deckH * 0.74, 0.010 * S, 0.004 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('rear_io_plate', rearPlateGeo, matDarkTrim));
  rearPlate.position.set(0, L.chassisCenterY, L.backFaceZ - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('rear_io_silkscreen', rearPlate, matBackPlateDecal, [L.bodyW * 0.78, L.deckH * 0.64], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const rcaCollarGeo = new THREE.CylinderGeometry(L.rJack, L.rJack, 0.018 * S, 12);
  rcaCollarGeo.rotateX(Math.PI * 0.5);
  const rcaPinGeo = new THREE.CylinderGeometry(L.rJack * 0.52, L.rJack * 0.52, 0.022 * S, 10);
  rcaPinGeo.rotateX(Math.PI * 0.5);

  const rcaSpecs = [
    ['in_l', -L.bodyW * 0.28, matRcaWhite],
    ['in_r', -L.bodyW * 0.20, matRecRed],
    ['out_l', -L.bodyW * 0.06, matRcaWhite],
    ['out_r', 0.02 * S, matRecRed]
  ];
  for (const [jTag, jx, jMat] of rcaSpecs) {
    const collar = makeMesh(`rear_rca_collar_${jTag}`, rcaCollarGeo, jMat, false);
    collar.position.set(jx, L.chassisCenterY - 0.006 * S, L.backFaceZ - 0.014 * S);
    animGroup.add(collar);
    const pin = makeMesh(`rear_rca_pin_${jTag}`, rcaPinGeo, matHardware, false);
    pin.position.set(jx, L.chassisCenterY - 0.006 * S, L.backFaceZ - 0.018 * S);
    animGroup.add(pin);
  }
  rcaCollarGeo.dispose();
  rcaPinGeo.dispose();

  const acInletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.042 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const acInlet = markNamedPart(makeMesh('rear_ac_inlet', acInletGeo, matRubber));
  acInlet.position.set(L.bodyW * 0.26, L.chassisCenterY - 0.008 * S, L.backFaceZ - 0.012 * S);
  animGroup.add(acInlet);
  acInletGeo.dispose();

  // --- Sockets & Collider ---
  addSocket('interior_socket', animGroup, [L.bayX, L.bayY, L.bayInnerBackZ + 0.015 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.chassisTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_deck_body',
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