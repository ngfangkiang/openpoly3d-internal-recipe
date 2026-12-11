// Asset: top_loading_betamax | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Top-loading Betamax VCR deck with hinged pop-up cassette elevator, helical head drum,
// piano-key transport controls, VFD clock display, rear RCA/RF I/O bay, and wood/rack-mount trims.

export const meta = {
  id: 'top_loading_betamax',
  name: 'Top-Loading Betamax Deck',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'media_deck', 'customizable_colorway'],
  sceneTags: ['retro', 'betamax', 'vcr', 'electronics', 'vintage', 'cassette', 'hifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed top-loading cassette bay for tape cartridges or small props',
    top_stack: 'Flat right-side top deck for stacking videotapes, remote controls, or decor',
    slot_1: 'Top surface of the hinged cassette elevator lid'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'silver_walnut',
      options: ['silver_walnut', 'midnight_hi_fi', 'broadcast_studio']
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    hasCassette: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWoodCabinet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Classic Silver Walnut',
      values: { colorway: 'silver_walnut', deckWidth: 0.68, hasCassette: true, hasWoodCabinet: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Rack Deck',
      values: { colorway: 'midnight_hi_fi', deckWidth: 0.56, hasCassette: false, hasWoodCabinet: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Collector Deck',
      values: { colorway: 'silver_walnut', deckWidth: 0.84, hasCassette: true, hasWoodCabinet: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Recording',
      values: { colorway: 'midnight_hi_fi', deckWidth: 0.72, hasCassette: true, hasWoodCabinet: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Broadcast Rack-Mount',
      values: { colorway: 'broadcast_studio', deckWidth: 0.76, hasCassette: true, hasWoodCabinet: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'betamax_cassette_stack',
    'retro_crt_television',
    'wired_vcr_remote_control',
    'analog_audio_cassette_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['silver_walnut', 'midnight_hi_fi', 'broadcast_studio'], 'silver_walnut');
  const deckWidth = clamp(options.deckWidth, 0.56, 0.84, 0.68);
  const hasCassette = options.hasCassette !== undefined ? Boolean(options.hasCassette) : true;
  const hasWoodCabinet = options.hasWoodCabinet !== undefined ? Boolean(options.hasWoodCabinet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, deckWidth, hasCassette, hasWoodCabinet, openAmount, nightMode, scale: scaleVal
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
      chassis: '#353A42',
      fascia: '#C6CDD5',
      trim: '#252930',
      wood: '#7C4B2A',
      brass: '#D4A24C',
      cassette: '#262A31',
      accentRec: '#D9383A',
      accentEject: '#E8832A',
      vfd: '#39F3D6'
    },
    midnight_hi_fi: {
      chassis: '#252932',
      fascia: '#434A56',
      trim: '#1B1E24',
      wood: '#5A3520',
      brass: '#C99B49',
      cassette: '#1F2329',
      accentRec: '#E63946',
      accentEject: '#F4A261',
      vfd: '#00E5FF'
    },
    broadcast_studio: {
      chassis: '#3B424C',
      fascia: '#9AA4B2',
      trim: '#2B3038',
      wood: '#6B4E35',
      brass: '#D8AD56',
      cassette: '#2B303A',
      accentRec: '#E03E36',
      accentEject: '#FF9E2C',
      vfd: '#7CFF6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.silver_walnut;

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const footH = 0.024 * S;
  const deckW = deckWidth * S;
  const deckD = 0.44 * S;
  const baseH = 0.125 * S;
  const upperH = 0.082 * S;
  const deckH = baseH + upperH;
  const topDeckY = footH + deckH;
  const upperW = deckW - 0.016 * S;
  const upperD = deckD - 0.016 * S;
  const bayW = Math.min(upperW * 0.54, 0.34 * S);
  const bayD = upperD * 0.72;
  const bayCenterX = upperW * 0.5 - bayW * 0.5 - 0.018 * S;
  const bayCenterZ = 0.022 * S;
  const rightW = Math.max(0.14 * S, upperW - bayW - 0.032 * S);
  const rightCenterX = -upperW * 0.5 + rightW * 0.5 + 0.008 * S;
  const lidH = 0.030 * S;
  const lidW = bayW - 0.018 * S;
  const lidD = bayD - 0.014 * S;
  const lidHingeY = topDeckY + 0.002 * S;
  const lidHingeZ = bayCenterZ - bayD * 0.5 + 0.012 * S;
  const cheekThick = 0.024 * S;

  const L = strictLayout({
    S, smooth, footH, deckW, deckD, baseH, upperH, deckH, topDeckY,
    upperW, upperD, bayW, bayD, bayCenterX, bayCenterZ,
    rightW, rightCenterX, lidH, lidW, lidD, lidHingeY, lidHingeZ, cheekThick,
    hasCassette, hasWoodCabinet
  });

  const matChassis = makeMat('mat_betamax_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.46, metalness: 0.22,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFascia = makeMat('mat_betamax_fascia', 'metal_hardware', {
    color: pal.fascia, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matDarkTrim = makeMat('mat_betamax_dark_trim', 'primary_surface', {
    color: pal.trim, roughness: 0.54, metalness: 0.14
  });
  const matRubber = makeMat('mat_betamax_rubber', 'primary_surface', {
    color: '#202328', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matWood = makeMat('mat_betamax_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03
  });
  const matBrass = makeMat('mat_betamax_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKnurl = makeMat('mat_betamax_knurl', 'metal_hardware', {
    color: '#B8C2CC', roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matCassette = makeMat('mat_betamax_cassette', 'primary_surface', {
    color: pal.cassette, roughness: 0.76, metalness: 0.04
  });
  const matReelWhite = makeMat('mat_betamax_reel_white', 'cloth_accent', {
    color: '#ECE9E1', roughness: 0.48, metalness: 0.04
  });
  const matRecKey = makeMat('mat_betamax_rec_key', 'cloth_accent', {
    color: pal.accentRec, roughness: 0.36, metalness: 0.08
  });
  const matEjectKey = makeMat('mat_betamax_eject_key', 'cloth_accent', {
    color: pal.accentEject, roughness: 0.38, metalness: 0.08
  });
  const matGlass = makeMat('mat_betamax_glass', 'glass_clear', {
    color: '#9BD2E6', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLedPower = makeMat('mat_betamax_led_power', 'emissive_core', {
    color: pal.vfd, roughness: 0.14, metalness: 0.10,
    emissive: pal.vfd, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: pal.vfd, dayEmissiveIntensity: 0.45,
    nightEmissive: pal.vfd, nightEmissiveIntensity: 1.55
  });
  const matLedRec = makeMat('mat_betamax_led_rec', 'emissive_core', {
    color: pal.accentRec, roughness: 0.14, metalness: 0.10,
    emissive: pal.accentRec, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: pal.accentRec, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.accentRec, nightEmissiveIntensity: 1.45
  });
  const matRcaYellow = makeMat('mat_betamax_rca_yellow', 'cloth_accent', { color: '#E8C53A', roughness: 0.42, metalness: 0.05 });
  const matRcaWhite = makeMat('mat_betamax_rca_white', 'cloth_accent', { color: '#E6E8EC', roughness: 0.42, metalness: 0.05 });
  const matRcaRed = makeMat('mat_betamax_rca_red', 'cloth_accent', { color: '#D64545', roughness: 0.42, metalness: 0.05 });

  const matVfdDecal = makeCanvasDecal('mat_betamax_vfd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1318';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2C36';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#18242C';
    ctx2d.fillRect(20, 22, w - 40, h - 44);
    ctx2d.fillStyle = pal.vfd;
    ctx2d.font = 'bold 78px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('12:04', 34, 114, 240);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('CH 04', 320, 74, 155);
    ctx2d.fillStyle = pal.vfd;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BETA II  STEREO', 34, 166, 260);
    ctx2d.fillStyle = '#FF4D5A';
    ctx2d.fillRect(322, 102, 22, 22);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('REC', 354, 121, 110);
    for (let i = 0; i < 10; i++) {
      ctx2d.fillStyle = i < 7 ? pal.vfd : '#FF9E2C';
      ctx2d.fillRect(34 + i * 42, 194, 30, 18);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: pal.vfd, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: pal.vfd, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.vfd, nightEmissiveIntensity: 1.15
  });

  const matCounterDecal = makeCanvasDecal('mat_betamax_counter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14171C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A7380';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    for (let i = 1; i < 4; i++) {
      ctx2d.fillStyle = '#2B313B';
      ctx2d.fillRect(i * (w / 4) - 2, 10, 4, h - 20);
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    const digits = ['0', '4', '2', '8'];
    for (let i = 0; i < 4; i++) {
      ctx2d.fillText(digits[i], (i + 0.5) * (w / 4), h * 0.68, w / 4 - 10);
    }
  }, { width: 256, height: 96, transparent: false, roughness: 0.32, metalness: 0.05 });

  const matBrandDecal = makeCanvasDecal('mat_betamax_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0F4F8';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BETAMAX', w * 0.5, h * 0.52, w - 40);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SL-7200 HI-FI DECK', w * 0.5, h * 0.80, w - 40);
  }, { width: 384, height: 128, transparent: false, roughness: 0.30, metalness: 0.25 });

  const matTapeLabel = makeCanvasDecal('mat_betamax_tape_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D9383A';
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillStyle = '#E8832A';
    ctx2d.fillRect(0, h * 0.24, w, h * 0.14);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, h * 0.38, w, h * 0.10);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('L-500 BETA', 22, h * 0.78, w - 44);
  }, { width: 320, height: 128, transparent: false, roughness: 0.62, metalness: 0.02 });

  const matRearSpecDecal = makeCanvasDecal('mat_betamax_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B1F26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA4B2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5EBF2';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL SL-7200 BETAMAX', 22, 48, w - 44);
    ctx2d.fillStyle = '#B4C0CE';
    ctx2d.font = '22px monospace';
    ctx2d.fillText('AC 120V ~ 60Hz  42W', 22, 86, w - 44);
    ctx2d.fillText('VHF/UHF 75 OHM  VIDEO/AUDIO', 22, 118, w - 44);
  }, { width: 384, height: 144, transparent: false, roughness: 0.44, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.silver_walnut;
    if (matByName.mat_betamax_chassis) matByName.mat_betamax_chassis.color.set(p.chassis);
    if (matByName.mat_betamax_fascia) matByName.mat_betamax_fascia.color.set(p.fascia);
    if (matByName.mat_betamax_dark_trim) matByName.mat_betamax_dark_trim.color.set(p.trim);
    if (matByName.mat_betamax_wood) matByName.mat_betamax_wood.color.set(p.wood);
    if (matByName.mat_betamax_brass) matByName.mat_betamax_brass.color.set(p.brass);
    if (matByName.mat_betamax_cassette) matByName.mat_betamax_cassette.color.set(p.cassette);
    if (matByName.mat_betamax_rec_key) matByName.mat_betamax_rec_key.color.set(p.accentRec);
    if (matByName.mat_betamax_eject_key) matByName.mat_betamax_eject_key.color.set(p.accentEject);
    if (matByName.mat_betamax_led_power) {
      matByName.mat_betamax_led_power.color.set(p.vfd);
      setDayEmissive(matByName.mat_betamax_led_power, p.vfd, 0.45);
      setNightEmissive(matByName.mat_betamax_led_power, p.vfd, 1.55);
    }
    if (matByName.mat_betamax_led_rec) {
      matByName.mat_betamax_led_rec.color.set(p.accentRec);
      setDayEmissive(matByName.mat_betamax_led_rec, p.accentRec, 0.25);
      setNightEmissive(matByName.mat_betamax_led_rec, p.accentRec, 1.45);
    }
    if (matByName.mat_betamax_vfd_decal) {
      setDayEmissive(matByName.mat_betamax_vfd_decal, p.vfd, 0.35);
      setNightEmissive(matByName.mat_betamax_vfd_decal, p.vfd, 1.15);
    }
  });

  // 1. Isolation Feet (4x lathe rubber feet with brass trim collar)
  const rFoot = 0.036 * S;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot * 0.92, 0],
    [rFoot, L.footH * 0.38],
    [rFoot * 0.94, L.footH * 0.85],
    [rFoot * 0.80, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 16);
  const footRingGeo = makeLatheProfile([
    [0, L.footH * 0.45],
    [rFoot * 1.04, L.footH * 0.45],
    [rFoot * 1.04, L.footH * 0.72],
    [0, L.footH * 0.72]
  ], 16);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.deckW * 0.5 - 0.068 * S);
      const fz = sz * (L.deckD * 0.5 - 0.062 * S);
      const foot = makeMesh(`betamax_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      const ring = makeMesh(`betamax_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footRingGeo, matBrass);
      ring.position.set(fx, 0, fz);
      animGroup.add(ring);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  // 2. Lower Main Chassis + Upper Split Deck (Hollow Cassette Well + Right Louver Deck)
  const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.baseH, L.deckD, 0.014 * S, 2, L.smooth));
  const lowerMesh = markNamedPart(makeMesh('betamax_lower_chassis', lowerGeo, matChassis));
  lowerMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const bayWellGeo = makeRecessedPanel(L.bayW, L.upperH + 0.010 * S, L.bayD, 0.016 * S, L.upperH * 0.82, 0.008 * S, { upAxis: '+y' });
  const bayWellMesh = markNamedPart(makeMesh('betamax_cassette_well', bayWellGeo, matDarkTrim));
  bayWellMesh.position.set(L.bayCenterX, L.footH + L.baseH + L.upperH * 0.5 - 0.005 * S, L.bayCenterZ);
  animGroup.add(bayWellMesh);
  bayWellGeo.dispose();

  const bayRearFillD = Math.max(0.05 * S, L.upperD * 0.5 + L.bayCenterZ - L.bayD * 0.5);
  const bayRearFillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW, L.upperH, bayRearFillD + 0.008 * S, 0.008 * S, 1, L.smooth));
  const bayRearFill = makeMesh('betamax_deck_rear_collar', bayRearFillGeo, matChassis);
  bayRearFill.position.set(L.bayCenterX, L.footH + L.baseH + L.upperH * 0.5, -L.upperD * 0.5 + bayRearFillD * 0.5);
  animGroup.add(bayRearFill);
  bayRearFillGeo.dispose();

  const rightDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rightW, L.upperH, L.upperD, 0.010 * S, 2, L.smooth));
  const rightDeckMesh = markNamedPart(makeMesh('betamax_right_deck', rightDeckGeo, matChassis));
  rightDeckMesh.position.set(L.rightCenterX, L.footH + L.baseH + L.upperH * 0.5, 0);
  animGroup.add(rightDeckMesh);
  rightDeckGeo.dispose();

  const seamStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, L.upperD - 0.012 * S, 0.003 * S, 1, 2.8));
  const seamStrip = makeMesh('betamax_deck_divider', seamStripGeo, matFascia);
  seamStrip.position.set(L.bayCenterX - L.bayW * 0.5 - 0.006 * S, L.topDeckY + 0.002 * S, 0);
  animGroup.add(seamStrip);
  seamStripGeo.dispose();

  // Top Right Cooling Louver Bay + Brand Plaque (Top-Down Detail)
  const louverW = L.rightW * 0.74;
  const louverD = L.upperD * 0.44;
  const louverGeo = makeRecessedPanel(louverW, 0.016 * S, louverD, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' });
  const louverBay = makeMesh('betamax_top_louver_bay', louverGeo, matDarkTrim);
  louverBay.position.set(L.rightCenterX, L.topDeckY + 0.002 * S, -L.upperD * 0.18);
  animGroup.add(louverBay);
  louverGeo.dispose();

  const slatGeo = makeRoundedBox(louverW - 0.030 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 6; i++) {
    const slat = makeMesh(`betamax_louver_slat_${i + 1}`, slatGeo, matChassis);
    slat.position.set(L.rightCenterX, L.topDeckY + 0.004 * S, -L.upperD * 0.18 - louverD * 0.34 + i * (louverD * 0.68 / 5));
    slat.rotation.x = 0.22;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const topPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rightW * 0.68, 0.008 * S, 0.068 * S, 0.003 * S, 1, 2.8));
  const topPlaque = makeMesh('betamax_top_brand_plaque', topPlaqueGeo, matFascia);
  topPlaque.position.set(L.rightCenterX, L.topDeckY + 0.004 * S, L.upperD * 0.24);
  animGroup.add(topPlaque);
  topPlaqueGeo.dispose();
  mountSurfaceDecal('betamax_top_brand_decal', topPlaque, matBrandDecal, [L.rightW * 0.62, 0.056 * S], {
    face: '+y', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  // 3. Internal Mechanical Transport (Helical-Scan Video Drum + Twin Drive Spindles inside Bay)
  const bayFloorY = L.topDeckY - L.upperH * 0.82;
  const rDrum = 0.036 * S;
  const drumGeo = makeLatheProfile([
    [0, 0],
    [rDrum, 0],
    [rDrum, 0.022 * S],
    [rDrum * 0.92, 0.024 * S],
    [rDrum * 0.92, 0.036 * S],
    [rDrum * 0.65, 0.040 * S],
    [0, 0.040 * S]
  ], 18);
  const drumMesh = markNamedPart(makeMesh('betamax_video_head_drum', drumGeo, matKnurl));
  drumMesh.position.set(L.bayCenterX + L.bayW * 0.14, bayFloorY - 0.004 * S, L.bayCenterZ - L.bayD * 0.16);
  drumMesh.rotation.z = 0.08;
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const rSpindle = 0.015 * S;
  const spindleGeo = makeLatheProfile([
    [0, 0],
    [rSpindle * 1.4, 0],
    [rSpindle * 1.4, 0.010 * S],
    [rSpindle * 0.72, 0.012 * S],
    [rSpindle * 0.62, 0.032 * S],
    [0, 0.034 * S]
  ], 12);
  for (const [si, sx] of [[1, -0.058 * S], [2, 0.058 * S]]) {
    const spindle = makeMesh(`betamax_drive_spindle_${si}`, spindleGeo, matBrass);
    spindle.position.set(L.bayCenterX + sx, bayFloorY - 0.004 * S, L.bayCenterZ + L.bayD * 0.12);
    animGroup.add(spindle);
  }
  spindleGeo.dispose();

  // 4. Woodgrain Cabinet Cheeks OR Industrial Rack-Mount Ears & Grab Handles (Structure Knob)
  if (L.hasWoodCabinet) {
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekThick, L.deckH - 0.010 * S, L.deckD - 0.012 * S, 0.008 * S, 2, L.smooth));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + L.cheekThick * 1.4, 0.014 * S, 0.026 * S, 0.005 * S, 1, L.smooth));
    for (const sx of [-1, 1]) {
      const cheek = markNamedPart(makeMesh(`betamax_wood_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.deckW * 0.5 + L.cheekThick * 0.5 - 0.006 * S), L.footH + L.deckH * 0.5, 0);
      animGroup.add(cheek);
    }
    const rearRail = makeMesh('betamax_wood_rear_rail', topRailGeo, matWood);
    rearRail.position.set(0, L.topDeckY + 0.005 * S, -L.deckD * 0.5 + 0.016 * S);
    animGroup.add(rearRail);
    cheekGeo.dispose();
    topRailGeo.dispose();
  } else {
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.deckH - 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const handlePts = [
      [0, 0.058 * S, -0.010 * S],
      [0, 0.058 * S, 0.044 * S],
      [0, -0.058 * S, 0.044 * S],
      [0, -0.058 * S, -0.010 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.009 * S, 18, 10, { profile: 'round' });
    const boltGeo = makeLatheProfile([[0, 0], [0.007 * S, 0], [0.007 * S, 0.008 * S], [0, 0.008 * S]], 8);
    for (const sx of [-1, 1]) {
      const ear = markNamedPart(makeMesh(`betamax_rack_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matDarkTrim));
      ear.position.set(sx * (L.deckW * 0.5 + 0.014 * S), L.footH + L.deckH * 0.5, L.deckD * 0.5 - 0.012 * S);
      animGroup.add(ear);

      const handle = makeMesh(`betamax_rack_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matKnurl);
      handle.position.set(sx * (L.deckW * 0.5 + 0.016 * S), L.footH + L.deckH * 0.5, L.deckD * 0.5 - 0.004 * S);
      animGroup.add(handle);

      for (const sy of [-1, 1]) {
        const bolt = makeMesh(`betamax_rack_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
        bolt.rotation.x = Math.PI / 2;
        bolt.position.set(sx * (L.deckW * 0.5 + 0.022 * S), L.footH + L.deckH * 0.5 + sy * 0.078 * S, L.deckD * 0.5 - 0.004 * S);
        animGroup.add(bolt);
      }
    }
    earGeo.dispose();
    handleGeo.dispose();
    boltGeo.dispose();
  }

  // 5. Front Brushed-Aluminum Control Fascia (+Z)
  const fasciaZ = L.deckD * 0.5 + 0.006 * S;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.012 * S, L.deckH - 0.014 * S, 0.020 * S, 0.006 * S, 2, L.smooth));
  const fasciaMesh = markNamedPart(makeMesh('betamax_front_fascia', fasciaGeo, matFascia));
  fasciaMesh.position.set(0, L.footH + L.deckH * 0.5, fasciaZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const stripW = L.deckW * 0.90;
  const stripH = 0.082 * S;
  const stripGeo = makeRecessedPanel(stripW, stripH, 0.018 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
  const stripMesh = makeMesh('betamax_control_bezel', stripGeo, matDarkTrim);
  stripMesh.position.set(0, L.footH + L.deckH * 0.68, fasciaZ + 0.008 * S);
  animGroup.add(stripMesh);
  stripGeo.dispose();

  // VFD Clock & Status Display (Upper Right -X)
  const vfdW = L.deckW * 0.34;
  const vfdH = 0.060 * S;
  const vfdX = -L.deckW * 0.22;
  const vfdY = L.footH + L.deckH * 0.68;
  const vfdBackGeo = makeRoundedBox(vfdW, vfdH, 0.008 * S, 0.002 * S, 1, 2.5);
  const vfdBack = markNamedPart(makeMesh('betamax_vfd_screen', vfdBackGeo, matDarkTrim));
  vfdBack.position.set(vfdX, vfdY, fasciaZ + 0.010 * S);
  animGroup.add(vfdBack);
  vfdBackGeo.dispose();
  mountSurfaceDecal('betamax_vfd_display', vfdBack, matVfdDecal, [vfdW * 0.94, vfdH * 0.90], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const vfdGlassGeo = makeRoundedBox(vfdW + 0.008 * S, vfdH + 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const vfdGlass = makeMesh('betamax_vfd_glass', vfdGlassGeo, matGlass, false);
  vfdGlass.position.set(vfdX, vfdY, fasciaZ + 0.017 * S);
  animGroup.add(vfdGlass);
  vfdGlassGeo.dispose();

  // Mechanical 4-Digit Tape Counter + Reset Button (Upper Left +X)
  const counterW = 0.115 * S;
  const counterH = 0.036 * S;
  const counterX = L.deckW * 0.14;
  const counterGeo = makeRoundedBox(counterW, counterH, 0.010 * S, 0.003 * S, 1, 2.6);
  const counterBox = makeMesh('betamax_tape_counter', counterGeo, matDarkTrim);
  counterBox.position.set(counterX, vfdY + 0.006 * S, fasciaZ + 0.012 * S);
  animGroup.add(counterBox);
  counterGeo.dispose();
  mountSurfaceDecal('betamax_counter_digits', counterBox, matCounterDecal, [counterW * 0.90, counterH * 0.84], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const resetBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const resetBtn = makeMesh('betamax_counter_reset', resetBtnGeo, matFascia);
  resetBtn.position.set(counterX + counterW * 0.5 + 0.022 * S, vfdY + 0.006 * S, fasciaZ + 0.016 * S);
  animGroup.add(resetBtn);
  resetBtnGeo.dispose();

  // Power Toggle Switch + Power & Rec Indicator LEDs (Far Left +X)
  const pwrX = L.deckW * 0.38;
  const pwrBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const pwrBtn = makeMesh('betamax_power_switch', pwrBaseGeo, matDarkTrim);
  pwrBtn.position.set(pwrX, vfdY, fasciaZ + 0.016 * S);
  animGroup.add(pwrBtn);
  pwrBaseGeo.dispose();

  const rLed = 0.0075 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 10, 8);
  const pwrLed = makeMesh('betamax_power_led', ledGeo, matLedPower, false);
  pwrLed.position.set(pwrX, vfdY + 0.028 * S, fasciaZ + 0.016 * S);
  animGroup.add(pwrLed);
  const recLed = makeMesh('betamax_rec_led', ledGeo, matLedRec, false);
  recLed.position.set(counterX - counterW * 0.5 - 0.024 * S, vfdY + 0.006 * S, fasciaZ + 0.016 * S);
  animGroup.add(recLed);
  ledGeo.dispose();

  // Piano-Key Transport Buttons (Lower Left +X: EJECT, REC, PLAY, REW, FF, STOP)
  const keyCount = 6;
  const keyW = 0.038 * S;
  const keyH = 0.026 * S;
  const keyD = 0.030 * S;
  const keyGap = 0.008 * S;
  const keysTotalW = keyCount * keyW + (keyCount - 1) * keyGap;
  const keysStartX = L.deckW * 0.14 + keysTotalW * 0.5 - keyW * 0.5;
  const keysY = L.footH + L.deckH * 0.25;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, keyH, keyD, 0.005 * S, 1, 2.8));
  const keyTrayGeo = makeRecessedPanel(keysTotalW + 0.028 * S, keyH + 0.022 * S, 0.016 * S, 0.008 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' });
  const keyTray = makeMesh('betamax_piano_key_tray', keyTrayGeo, matDarkTrim);
  keyTray.position.set(L.deckW * 0.14, keysY, fasciaZ + 0.008 * S);
  animGroup.add(keyTray);
  keyTrayGeo.dispose();

  const keySpecs = [
    { name: 'eject', mat: matEjectKey, zOff: 0.003 * S },
    { name: 'rec', mat: matRecKey, zOff: 0.002 * S },
    { name: 'play', mat: matFascia, zOff: -0.004 * S },
    { name: 'rew', mat: matFascia, zOff: 0.002 * S },
    { name: 'ff', mat: matFascia, zOff: 0.002 * S },
    { name: 'stop', mat: matFascia, zOff: 0.002 * S }
  ];
  for (let i = 0; i < keySpecs.length; i++) {
    const ks = keySpecs[i];
    const keyMesh = makeMesh(`betamax_key_${ks.name}`, keyGeo, ks.mat);
    keyMesh.position.set(keysStartX - i * (keyW + keyGap), keysY, fasciaZ + 0.018 * S + ks.zOff);
    keyMesh.rotation.x = 0.10;
    animGroup.add(keyMesh);
  }
  keyGeo.dispose();

  // Knurled VHF/UHF Rotary Dials & Tracking Control (Lower Right -X)
  const rDial = 0.024 * S;
  const dialGeo = makeLatheProfile([
    [0, 0],
    [rDial * 1.12, 0],
    [rDial * 1.12, 0.006 * S],
    [rDial, 0.008 * S],
    [rDial * 0.94, 0.026 * S],
    [rDial * 0.78, 0.030 * S],
    [0, 0.030 * S]
  ], 18);
  const rDialSmall = 0.014 * S;
  const smallDialGeo = makeLatheProfile([
    [0, 0],
    [rDialSmall, 0],
    [rDialSmall * 0.92, 0.020 * S],
    [0, 0.022 * S]
  ], 14);
  for (const [di, dx] of [[1, -L.deckW * 0.34], [2, -L.deckW * 0.23]]) {
    const dial = markNamedPart(makeMesh(`betamax_tuner_dial_${di}`, dialGeo, matKnurl));
    dial.rotation.x = Math.PI / 2;
    dial.position.set(dx, keysY, fasciaZ + 0.008 * S);
    animGroup.add(dial);
  }
  const trackDial = makeMesh('betamax_tracking_dial', smallDialGeo, matBrass);
  trackDial.rotation.x = Math.PI / 2;
  trackDial.position.set(-L.deckW * 0.13, keysY, fasciaZ + 0.008 * S);
  animGroup.add(trackDial);
  dialGeo.dispose();
  smallDialGeo.dispose();

  // 6. Back-3/4 Rear I/O Panel (-Z): RCA Jacks, RF Coax, Spec Plate, AC Cord Stub
  const rearZ = -L.deckD * 0.5 - 0.004 * S;
  const ioPanelW = L.deckW * 0.44;
  const ioPanelH = L.baseH * 0.74;
  const ioGeo = makeRecessedPanel(ioPanelW, ioPanelH, 0.016 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const ioPanel = markNamedPart(makeMesh('betamax_rear_io_panel', ioGeo, matDarkTrim));
  ioPanel.position.set(L.deckW * 0.18, L.footH + L.baseH * 0.54, rearZ);
  animGroup.add(ioPanel);
  ioGeo.dispose();

  const rJack = 0.0085 * S;
  const jackGeo = makeLatheProfile([
    [0, 0],
    [rJack * 1.25, 0],
    [rJack * 1.25, 0.006 * S],
    [rJack, 0.008 * S],
    [rJack, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const rcaDefs = [
    { name: 'video', mat: matRcaYellow, xOff: -0.075 * S },
    { name: 'audio_l', mat: matRcaWhite, xOff: -0.042 * S },
    { name: 'audio_r', mat: matRcaRed, xOff: -0.009 * S },
    { name: 'rf_in', mat: matBrass, xOff: 0.036 * S },
    { name: 'rf_out', mat: matBrass, xOff: 0.072 * S }
  ];
  for (const rca of rcaDefs) {
    const jMesh = makeMesh(`betamax_rear_jack_${rca.name}`, jackGeo, rca.mat);
    jMesh.rotation.x = -Math.PI / 2;
    jMesh.position.set(L.deckW * 0.18 + rca.xOff, L.footH + L.baseH * 0.54, rearZ - 0.004 * S);
    animGroup.add(jMesh);
  }
  jackGeo.dispose();

  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.30, 0.068 * S, 0.008 * S, 0.002 * S, 1, 2.5));
  const specPlate = makeMesh('betamax_rear_spec_plate', specPlateGeo, matDarkTrim);
  specPlate.position.set(-L.deckW * 0.24, L.footH + L.baseH * 0.56, rearZ - 0.003 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();
  mountSurfaceDecal('betamax_rear_spec_decal', specPlate, matRearSpecDecal, [L.deckW * 0.28, 0.060 * S], {
    face: '-z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const cordPts = [
    [-L.deckW * 0.39, L.footH + 0.038 * S, rearZ + 0.008 * S],
    [-L.deckW * 0.39, L.footH + 0.036 * S, rearZ - 0.036 * S],
    [-L.deckW * 0.36, L.footH + 0.016 * S, rearZ - 0.062 * S],
    [-L.deckW * 0.30, L.footH + 0.012 * S, rearZ - 0.056 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, [0.011 * S, 0.007 * S, 0.006 * S, 0.006 * S], 16, 8);
  const cordMesh = makeMesh('betamax_ac_cord_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 7. Hinged Top-Loading Cassette Elevator Lid (lid_pivot at rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bayCenterX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-60, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.020 * S, 0.026 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`betamax_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matDarkTrim);
    knuckle.position.set(sx * (L.lidW * 0.36), 0.002 * S, 0.002 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidFrameGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.026 * S, L.lidH * 0.66, 0.005 * S, { upAxis: '+y' });
  const lidFrame = markNamedPart(makeMesh('betamax_elevator_lid', lidFrameGeo, matFascia));
  lidFrame.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidGlassGeo = makeRoundedBox(L.lidW - 0.056 * S, 0.005 * S, L.lidD - 0.056 * S, 0.002 * S, 1, 2.4);
  const lidGlass = makeMesh('betamax_lid_window', lidGlassGeo, matGlass, false);
  lidGlass.position.set(0, L.lidH - 0.006 * S, L.lidD * 0.5);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.38, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  const lidLip = makeMesh('betamax_lid_lift_lip', lidLipGeo, matDarkTrim);
  lidLip.position.set(0, L.lidH * 0.65, L.lidD + 0.006 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, L.lidD * 0.84, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`betamax_carrier_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matDarkTrim);
    rail.position.set(sx * (L.lidW * 0.5 - 0.010 * S), -0.010 * S, L.lidD * 0.5);
    lidOffset.add(rail);
  }
  railGeo.dispose();

  // 8. Betamax L-500 Cassette Inside Elevator Carrier (Structure Knob)
  if (L.hasCassette) {
    const tapeW = L.lidW - 0.036 * S;
    const tapeH = 0.022 * S;
    const tapeD = L.lidD - 0.038 * S;
    const tapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapeW, tapeH, tapeD, 0.004 * S, 1, 2.8));
    const tapeMesh = markNamedPart(makeMesh('betamax_cassette_shell', tapeGeo, matCassette));
    tapeMesh.position.set(0, -0.008 * S, L.lidD * 0.5 + 0.004 * S);
    lidOffset.add(tapeMesh);
    tapeGeo.dispose();

    const rReel = Math.min(tapeW * 0.14, 0.028 * S);
    const reelGeo = makeLatheProfile([
      [0, 0],
      [rReel, 0],
      [rReel, 0.006 * S],
      [rReel * 0.45, 0.008 * S],
      [0, 0.008 * S]
    ], 14);
    for (const [ri, rx] of [[1, -tapeW * 0.22], [2, tapeW * 0.22]]) {
      const reel = makeMesh(`betamax_cassette_reel_${ri}`, reelGeo, matReelWhite);
      reel.position.set(rx, 0.002 * S, L.lidD * 0.5 - tapeD * 0.06);
      lidOffset.add(reel);
    }
    reelGeo.dispose();

    mountSurfaceDecal('betamax_cassette_label', tapeMesh, matTapeLabel, [tapeW * 0.72, tapeD * 0.34], {
      face: '+y', offsetUV: [0, -tapeD * 0.24], surfaceOffset: 0.003 * S, parent: lidOffset
    });
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.bayCenterX, bayFloorY + 0.024 * S, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.rightCenterX, L.topDeckY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0, L.lidH, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_betamax_body',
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