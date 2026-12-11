// Asset: studio_fader_mixer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sloped studio fader mixing board with hinged VU meter bridge, prismatic master faders, and rear XLR patchbay.

export const meta = {
  id: 'studio_fader_mixer',
  name: 'Studio Fader Mixing Board',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_controls', 'audio_console', 'customizable_colorway'],
  sceneTags: ['mixer', 'fader', 'audio', 'studio', 'console', 'retro_tech', 'music'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hinged VU meter bridge for mounting a clip-on gooseneck studio lamp',
    slot_1: 'Rear XLR master patchbay input for audio cable connectors',
    slot_2: 'Front-right 1/4-inch headphone monitor jack for studio headphones'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_walnut',
      options: ['vintage_walnut', 'midnight_studio', 'broadcast_silver']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    channelCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasWoodCheeks: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    faderLevel: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '6-Ch Walnut Console',
      values: { colorway: 'vintage_walnut', accentColor: '', channelCount: 6, hasWoodCheeks: true, faderLevel: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 4-Ch Rack',
      values: { colorway: 'midnight_studio', accentColor: '', channelCount: 4, hasWoodCheeks: false, faderLevel: 0.3, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: '8-Ch Broadcast Master',
      values: { colorway: 'broadcast_silver', accentColor: '#00E5FF', channelCount: 8, hasWoodCheeks: true, faderLevel: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Live Session',
      values: { colorway: 'midnight_studio', accentColor: '#FF3B6B', channelCount: 6, hasWoodCheeks: false, faderLevel: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: '8-Ch Studio Rack',
      values: { colorway: 'vintage_walnut', accentColor: '#FF9E2C', channelCount: 8, hasWoodCheeks: false, faderLevel: 0.5, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'studio_condenser_mic',
    'studio_monitor_speaker',
    'dj_turntable_deck',
    'analog_synth_keyboard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_walnut', 'midnight_studio', 'broadcast_silver'], 'vintage_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const channelCount = clampInt(Math.round(clamp(options.channelCount, 4, 8, 6) / 2) * 2, 4, 8, 6);
  const hasWoodCheeks = options.hasWoodCheeks !== undefined ? Boolean(options.hasWoodCheeks) : true;
  const faderLevel = clamp(options.faderLevel, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, channelCount, hasWoodCheeks, faderLevel, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    vintage_walnut: {
      chassis: '#3E4550', faceplate: '#2A3038', wood: '#7E4F2B', metal: '#C4CCD4',
      rubber: '#262A30', faderCap: '#F2ECE1', masterCap: '#D6453D', knobCap: '#2F6FD6', accent: '#FF9E2C'
    },
    midnight_studio: {
      chassis: '#252932', faceplate: '#1C2028', wood: '#4A3628', metal: '#98A4B2',
      rubber: '#1A1D22', faderCap: '#DCE2EA', masterCap: '#FF3B6B', knobCap: '#00C2D6', accent: '#00E5FF'
    },
    broadcast_silver: {
      chassis: '#96A0AC', faceplate: '#434B56', wood: '#9C6B3F', metal: '#D4DCE4',
      rubber: '#30353D', faderCap: '#F6F4EE', masterCap: '#E06028', knobCap: '#3B8C5A', accent: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_walnut;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const stripPitch = 0.056 * S;
  const masterSectionW = 0.165 * S;
  const sideMargin = 0.036 * S;
  const baseW = channelCount * stripPitch + masterSectionW + sideMargin * 2;
  const baseD = 0.44 * S;
  const halfD = baseD * 0.5;
  const footH = 0.018 * S;
  const frontH = 0.052 * S;
  const rearH = 0.116 * S;
  const deckMidY = (frontH + rearH) * 0.5;
  const deckSlope = Math.atan2(rearH - frontH, baseD);
  const deckLen = Math.hypot(baseD, rearH - frontH);
  const cheekThick = 0.026 * S;
  const bridgeW = Math.min(baseW * 0.62, 0.34 * S);
  const bridgeH = 0.092 * S;
  const bridgeD = 0.056 * S;
  const bridgeHingeY = footH + rearH - 0.010 * S;
  const bridgeHingeZ = -halfD + 0.036 * S;
  const faderTrackLen = 0.132 * S;
  const faderSlideHalf = faderTrackLen * 0.41;

  const L = strictLayout({
    S, channelCount, hasWoodCheeks, stripPitch, masterSectionW, sideMargin,
    baseW, baseD, halfD, footH, frontH, rearH, deckMidY, deckSlope, deckLen,
    cheekThick, bridgeW, bridgeH, bridgeD, bridgeHingeY, bridgeHingeZ,
    faderTrackLen, faderSlideHalf
  });

  const matChassis = makeMat('mat_mixer_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.74,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matFaceplate = makeMat('mat_mixer_faceplate', 'secondary_trim', {
    color: pal.faceplate, roughness: 0.64, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_mixer_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matMetal = makeMat('mat_mixer_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFaderCap = makeMat('mat_mixer_fader_cap', 'primary_surface', {
    color: pal.faderCap, roughness: 0.42, metalness: 0.04
  });
  const matMasterCap = makeMat('mat_mixer_master_cap', 'cloth_accent', {
    color: pal.masterCap, roughness: 0.38, metalness: 0.05
  });
  const matKnobCap = makeMat('mat_mixer_knob_cap', 'cloth_accent', {
    color: pal.knobCap, roughness: 0.40, metalness: 0.05
  });
  const matGlassVu = makeMat('mat_mixer_vu_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matLedAccent = makeMat('mat_mixer_led_accent', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  const matLedGreen = makeMat('mat_mixer_led_green', 'emissive_core', {
    color: '#3FB950', roughness: 0.18, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.18,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.15
  });
  const matLedAmber = makeMat('mat_mixer_led_amber', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.18, metalness: 0.08,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.2 : 0.18,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.2
  });

  const matVuDecal = makeCanvasDecal('mat_mixer_vu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191C22';
    ctx2d.fillRect(0, 0, w, h);
    const drawMeter = (cx, label, needleNorm) => {
      const mw = w * 0.43;
      const mh = h * 0.78;
      const x0 = cx - mw * 0.5;
      const y0 = h * 0.11;
      ctx2d.fillStyle = '#FFF3D1';
      ctx2d.fillRect(x0, y0, mw, mh);
      ctx2d.strokeStyle = '#3A3E46';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(x0, y0, mw, mh);
      const pivY = y0 + mh * 0.92;
      const rArc = mh * 0.68;
      ctx2d.beginPath();
      ctx2d.arc(cx, pivY, rArc, Math.PI * 1.18, Math.PI * 1.64);
      ctx2d.strokeStyle = '#252930';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.arc(cx, pivY, rArc, Math.PI * 1.64, Math.PI * 1.82);
      ctx2d.strokeStyle = '#D93838';
      ctx2d.lineWidth = 7;
      ctx2d.stroke();
      for (let t = 0; t <= 8; t++) {
        const ang = Math.PI * (1.18 + (t / 8) * 0.64);
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(ang) * (rArc - 10), pivY + Math.sin(ang) * (rArc - 10));
        ctx2d.lineTo(cx + Math.cos(ang) * (rArc + 5), pivY + Math.sin(ang) * (rArc + 5));
        ctx2d.strokeStyle = t >= 6 ? '#D93838' : '#252930';
        ctx2d.lineWidth = 3;
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#2A2D34';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('VU ' + label, cx, y0 + mh * 0.56, mw - 24);
      const nAng = Math.PI * (1.22 + needleNorm * 0.54);
      ctx2d.beginPath();
      ctx2d.moveTo(cx, pivY);
      ctx2d.lineTo(cx + Math.cos(nAng) * (rArc + 4), pivY + Math.sin(nAng) * (rArc + 4));
      ctx2d.strokeStyle = '#1E1F24';
      ctx2d.lineWidth = 4;
      ctx2d.stroke();
      ctx2d.fillStyle = '#2A2D34';
      ctx2d.beginPath();
      ctx2d.arc(cx, pivY, 10, 0, Math.PI * 2);
      ctx2d.fill();
    };
    drawMeter(w * 0.27, 'L', clamp(faderLevel * 0.92, 0.08, 0.96, 0.6));
    drawMeter(w * 0.73, 'R', clamp(faderLevel * 0.86 + 0.05, 0.08, 0.96, 0.62));
  }, {
    width: 512, height: 256, roughness: 0.35, metalness: 0.05, transparent: false,
    emissive: '#FFE2A8', emissiveIntensity: nightMode ? 0.85 : 0.08,
    dayEmissive: '#FFE2A8', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FFE2A8', nightEmissiveIntensity: 0.85
  });

  const matDeckDecal = makeCanvasDecal('mat_mixer_deck_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(220,228,236,0.55)';
    ctx2d.lineWidth = 2;
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    const totalCols = channelCount + 2;
    for (let i = 0; i < totalCols; i++) {
      const cx = (i + 0.5) * (w / totalCols);
      if (i > 0) {
        ctx2d.beginPath();
        ctx2d.moveTo(i * (w / totalCols), 14);
        ctx2d.lineTo(i * (w / totalCols), h - 14);
        ctx2d.stroke();
      }
      const lbl = i < channelCount ? `CH ${i + 1}` : (i === channelCount ? 'AUX' : 'MAIN');
      ctx2d.fillText(lbl, cx, h - 10, (w / totalCols) - 8);
      for (let tick = 0; tick < 7; tick++) {
        const ty = h * 0.42 + tick * (h * 0.072);
        const tw = tick === 2 ? 16 : 10;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - tw, ty);
        ctx2d.lineTo(cx - 5, ty);
        ctx2d.moveTo(cx + 5, ty);
        ctx2d.lineTo(cx + tw, ty);
        ctx2d.stroke();
      }
    }
  }, { width: 512, height: 256, roughness: 0.58, metalness: 0.06, transparent: true });

  const matRearDecal = makeCanvasDecal('mat_mixer_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7E8896';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OPENPOLY STUDIO CONSOLE · +48V PHANTOM · MAIN BALANCED OUT', 20, 32, w - 40);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.fillText('MIC / LINE INPUTS 1-' + channelCount + '  |  STEREO BUS  |  AC 100-240V 50/60Hz', 20, h - 18, w - 40);
  }, { width: 512, height: 128, roughness: 0.56, metalness: 0.10, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_walnut;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_mixer_chassis) matByName.mat_mixer_chassis.color.set(p.chassis);
    if (matByName.mat_mixer_faceplate) matByName.mat_mixer_faceplate.color.set(p.faceplate);
    if (matByName.mat_mixer_wood) matByName.mat_mixer_wood.color.set(p.wood);
    if (matByName.mat_mixer_metal) matByName.mat_mixer_metal.color.set(p.metal);
    if (matByName.mat_mixer_rubber) matByName.mat_mixer_rubber.color.set(p.rubber);
    if (matByName.mat_mixer_fader_cap) matByName.mat_mixer_fader_cap.color.set(p.faderCap);
    if (matByName.mat_mixer_master_cap) matByName.mat_mixer_master_cap.color.set(p.masterCap);
    if (matByName.mat_mixer_knob_cap) matByName.mat_mixer_knob_cap.color.set(p.knobCap);
    if (matByName.mat_mixer_led_accent) {
      matByName.mat_mixer_led_accent.color.set(aHex);
      setDayEmissive(matByName.mat_mixer_led_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_mixer_led_accent, aHex, 1.35);
    }
    if (matByName.mat_mixer_led_green) {
      setDayEmissive(matByName.mat_mixer_led_green, '#3FB950', 0.18);
      setNightEmissive(matByName.mat_mixer_led_green, '#3FB950', 1.15);
    }
    if (matByName.mat_mixer_led_amber) {
      setDayEmissive(matByName.mat_mixer_led_amber, '#FF9E2C', 0.18);
      setNightEmissive(matByName.mat_mixer_led_amber, '#FF9E2C', 1.2);
    }
    if (matByName.mat_mixer_vu_decal) {
      setDayEmissive(matByName.mat_mixer_vu_decal, '#FFE2A8', 0.08);
      setNightEmissive(matByName.mat_mixer_vu_decal, '#FFE2A8', 0.85);
    }
  });

  // 1. Primary Sloped Wedge Chassis & Isolation Feet
  const wedgePts = [
    [-L.halfD, 0],
    [L.halfD, 0],
    [L.halfD, L.frontH],
    [-L.halfD, L.rearH]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.baseW, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const chassisMesh = markNamedPart(makeMesh('mixer_chassis', chassisGeo, matChassis));
  chassisMesh.position.set(0, L.footH, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const rFoot = 0.022 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.86, 0], [rFoot, L.footH * 0.35], [rFoot * 0.92, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`mixer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), 0, sz * (L.halfD - 0.045 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted Wood Cheek Panels or Studio Rack Ears (Structure Knob)
  if (L.hasWoodCheeks) {
    const cheekPts = [
      [-L.halfD - 0.008 * S, -0.004 * S],
      [L.halfD + 0.012 * S, -0.004 * S],
      [L.halfD + 0.012 * S, L.frontH + 0.012 * S],
      [-L.halfD - 0.008 * S, L.rearH + 0.014 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.006 * S, {
      axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
    }));
    const screwGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const cheek = markNamedPart(makeMesh(`mixer_wood_cheek_${sideTag}`, cheekGeo, matWood));
      cheek.position.set(sx * (L.baseW * 0.5 + L.cheekThick * 0.5 - 0.004 * S), L.footH, 0);
      animGroup.add(cheek);

      for (const [si, szFrac, syFrac] of [[1, -0.34, 0.62], [2, 0.0, 0.45], [3, 0.34, 0.34]]) {
        const screw = makeMesh(`mixer_cheek_screw_${sideTag}_${si}`, screwGeo, matMetal);
        screw.position.set(sx * (L.baseW * 0.5 + L.cheekThick - 0.003 * S), L.footH + L.rearH * syFrac, L.baseD * szFrac);
        animGroup.add(screw);
      }
    }
    cheekGeo.dispose();
    screwGeo.dispose();
  } else {
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.016 * S, L.baseD * 0.88, 0.004 * S, 1, 2.8));
    const boltGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.012 * S, 8);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const ear = markNamedPart(makeMesh(`mixer_rack_ear_${sideTag}`, earGeo, matMetal));
      ear.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.footH + L.frontH * 0.55, 0);
      animGroup.add(ear);
      for (const [bi, bz] of [[1, -L.halfD * 0.62], [2, L.halfD * 0.62]]) {
        const bolt = makeMesh(`mixer_rack_bolt_${sideTag}_${bi}`, boltGeo, matRubber);
        bolt.position.set(sx * (L.baseW * 0.5 + 0.016 * S), L.footH + L.frontH * 0.55 + 0.006 * S, bz);
        animGroup.add(bolt);
      }
    }
    earGeo.dispose();
    boltGeo.dispose();
  }

  // 3. Ergonomic Padded Front Wrist Bolster
  const wristGeo = makeRoundedBox(L.baseW - 0.012 * S, 0.020 * S, 0.036 * S, 0.008 * S, 2, 2.2);
  const wristBolster = markNamedPart(makeMesh('mixer_wrist_bolster', wristGeo, matRubber));
  wristBolster.position.set(0, L.footH + L.frontH + 0.004 * S, L.halfD - 0.012 * S);
  animGroup.add(wristBolster);
  wristGeo.dispose();

  // 4. Sloped Control Deck Group (Local Y = 0 sits flush on top slope of chassis)
  const deckGroup = makeGroup('console_deck_group');
  deckGroup.position.set(0, L.footH + L.deckMidY, 0);
  deckGroup.rotation.x = L.deckSlope;
  animGroup.add(deckGroup);

  const deckThick = 0.010 * S;
  const deckW = L.baseW - 0.028 * S;
  const deckD = L.deckLen - 0.068 * S;
  const faceplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, deckThick, deckD, 0.005 * S, 1, 2.8));
  const faceplateMesh = markNamedPart(makeMesh('mixer_faceplate', faceplateGeo, matFaceplate));
  faceplateMesh.position.set(0, deckThick * 0.5 - 0.002 * S, 0.008 * S);
  deckGroup.add(faceplateMesh);
  faceplateGeo.dispose();

  mountSurfaceDecal('mixer_deck_silkscreen', faceplateMesh, matDeckDecal, [deckW * 0.94, deckD * 0.92], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: deckGroup
  });

  // Shared Control Geometries
  const slotGeo = makeRoundedBox(0.011 * S, 0.006 * S, L.faderTrackLen, 0.002 * S, 1, 3.0);
  const faderSaddlePts = [
    [-0.015 * S, 0], [0.015 * S, 0], [0.013 * S, 0.018 * S],
    [0.004 * S, 0.013 * S], [-0.004 * S, 0.013 * S], [-0.013 * S, 0.018 * S]
  ];
  const faderCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(faderSaddlePts, 0.022 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const faderStemGeo = new THREE.BoxGeometry(0.004 * S, 0.014 * S, 0.005 * S);
  const faderStripeGeo = new THREE.BoxGeometry(0.020 * S, 0.0025 * S, 0.003 * S);

  const rKnob = 0.0105 * S;
  const knobBodyGeo = makeLatheProfile([
    [0, 0], [rKnob * 1.08, 0], [rKnob * 1.02, 0.005 * S], [rKnob * 0.94, 0.017 * S],
    [rKnob * 0.78, 0.020 * S], [0, 0.020 * S]
  ], 10);
  const knobCapGeo = makeLatheProfile([
    [0, 0.018 * S], [rKnob * 0.76, 0.018 * S], [rKnob * 0.70, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const knobPtrGeo = new THREE.BoxGeometry(0.0025 * S, 0.003 * S, rKnob * 0.85);
  const padGeo = makeRoundedBox(0.015 * S, 0.009 * S, 0.012 * S, 0.0025 * S, 1, 2.4);
  const rLed = 0.0036 * S;
  const ledGeo = new THREE.SphereGeometry(rLed, 6, 5);

  const deckSurfaceY = deckThick - 0.002 * S;
  const faderCenterZ = 0.092 * S;
  const leftStripX = -L.baseW * 0.5 + L.sideMargin + L.stripPitch * 0.5;

  // 5. Channel Strips (4 / 6 / 8 dynamic channels)
  const waveOffsets = [0.68, 0.84, 0.52, 0.90, 0.60, 0.76, 0.44, 0.72];
  for (let i = 0; i < L.channelCount; i++) {
    const cx = leftStripX + i * L.stripPitch;
    const slot = makeMesh(`ch_fader_slot_${i + 1}`, slotGeo, matRubber);
    slot.position.set(cx, deckSurfaceY + 0.001 * S, faderCenterZ);
    deckGroup.add(slot);

    const chLevel = clamp(waveOffsets[i % waveOffsets.length] * (0.45 + faderLevel * 0.65), 0.08, 0.95, 0.6);
    const faderZ = faderCenterZ + (0.5 - chLevel) * (L.faderSlideHalf * 2);

    const stem = makeMesh(`ch_fader_stem_${i + 1}`, faderStemGeo, matMetal);
    stem.position.set(cx, deckSurfaceY + 0.007 * S, faderZ);
    deckGroup.add(stem);

    const cap = makeMesh(`ch_fader_cap_${i + 1}`, faderCapGeo, matFaderCap);
    cap.position.set(cx, deckSurfaceY + 0.011 * S, faderZ);
    deckGroup.add(cap);

    const stripe = makeMesh(`ch_fader_stripe_${i + 1}`, faderStripeGeo, matRubber);
    stripe.position.set(cx, deckSurfaceY + 0.024 * S, faderZ);
    deckGroup.add(stripe);

    // Mute / Solo Pads + Peak LED
    const mutePad = makeMesh(`ch_mute_pad_${i + 1}`, padGeo, i % 3 === 1 ? matLedAmber : matRubber);
    mutePad.position.set(cx - 0.010 * S, deckSurfaceY + 0.004 * S, -0.002 * S);
    deckGroup.add(mutePad);

    const soloPad = makeMesh(`ch_solo_pad_${i + 1}`, padGeo, i % 2 === 0 ? matLedGreen : matRubber);
    soloPad.position.set(cx + 0.010 * S, deckSurfaceY + 0.004 * S, -0.002 * S);
    deckGroup.add(soloPad);

    const peakLed = makeMesh(`ch_peak_led_${i + 1}`, ledGeo, i % 2 === 0 ? matLedGreen : matLedAccent, false);
    peakLed.position.set(cx + 0.016 * S, deckSurfaceY + 0.0025 * S, faderCenterZ - L.faderTrackLen * 0.48);
    deckGroup.add(peakLed);

    // 3 Rotary EQ / Aux / Pan Knobs per channel
    for (let k = 0; k < 3; k++) {
      const kz = -0.044 * S - k * 0.042 * S;
      const kAngle = ((i * 1.1 + k * 0.9) % 2.4) - 1.2;
      const knobBody = makeMesh(`ch_${i + 1}_knob_${k + 1}`, knobBodyGeo, matRubber);
      knobBody.position.set(cx, deckSurfaceY, kz);
      deckGroup.add(knobBody);

      const capMat = k === 0 ? matMasterCap : (k === 1 ? matKnobCap : matMetal);
      const knobTop = makeMesh(`ch_${i + 1}_knob_cap_${k + 1}`, knobCapGeo, capMat);
      knobTop.position.set(cx, deckSurfaceY, kz);
      deckGroup.add(knobTop);

      const ptr = makeMesh(`ch_${i + 1}_knob_ptr_${k + 1}`, knobPtrGeo, matFaderCap);
      ptr.position.set(cx + Math.sin(kAngle) * rKnob * 0.34, deckSurfaceY + 0.0225 * S, kz - Math.cos(kAngle) * rKnob * 0.34);
      ptr.rotation.y = -kAngle;
      deckGroup.add(ptr);
    }
  }

  // 6. Master Bus Section with Prismatic Slide Faders (Zeroed Rest Pose)
  const masterBaseX = leftStripX + L.channelCount * L.stripPitch + 0.016 * S;
  const masterSlideZ = (0.5 - faderLevel) * (L.faderSlideHalf * 2);

  // Sub / Aux Prismatic Fader
  const subSlot = makeMesh('sub_fader_slot', slotGeo, matRubber);
  subSlot.position.set(masterBaseX, deckSurfaceY + 0.001 * S, faderCenterZ);
  deckGroup.add(subSlot);

  const faderSubPivot = markNamedPart(mountPivotAtLocal('fader_sub_pivot', deckGroup, [masterBaseX, deckSurfaceY, faderCenterZ], {
    role: 'fader_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.faderSlideHalf, L.faderSlideHalf] },
    defaultOpenRatio: faderLevel * 0.85
  }));
  const faderSubOffset = makeOffsetGroup(faderSubPivot, 'fader_sub_offset', { rot: [0, 0, 0], pos: [0, 0, masterSlideZ * 0.78] });
  const subStem = makeMesh('sub_fader_stem', faderStemGeo, matMetal);
  subStem.position.set(0, 0.007 * S, 0);
  faderSubOffset.add(subStem);
  const subCap = makeMesh('sub_fader_cap', faderCapGeo, matKnobCap);
  subCap.position.set(0, 0.011 * S, 0);
  faderSubOffset.add(subCap);

  // Master L/R Dual Prismatic Fader
  const mainLeftX = masterBaseX + 0.052 * S;
  const mainRightX = masterBaseX + 0.090 * S;
  for (const [tag, mx] of [['l', mainLeftX], ['r', mainRightX]]) {
    const mSlot = makeMesh(`master_fader_slot_${tag}`, slotGeo, matRubber);
    mSlot.position.set(mx, deckSurfaceY + 0.001 * S, faderCenterZ);
    deckGroup.add(mSlot);
  }

  const masterMidX = (mainLeftX + mainRightX) * 0.5;
  const faderMasterPivot = markNamedPart(mountPivotAtLocal('fader_master_pivot', deckGroup, [masterMidX, deckSurfaceY, faderCenterZ], {
    role: 'fader_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.faderSlideHalf, L.faderSlideHalf] },
    defaultOpenRatio: faderLevel
  }));
  const faderMasterOffset = makeOffsetGroup(faderMasterPivot, 'fader_master_offset', { rot: [0, 0, 0], pos: [0, 0, masterSlideZ] });
  for (const [tag, dx] of [['l', mainLeftX - masterMidX], ['r', mainRightX - masterMidX]]) {
    const mStem = makeMesh(`master_fader_stem_${tag}`, faderStemGeo, matMetal);
    mStem.position.set(dx, 0.007 * S, 0);
    faderMasterOffset.add(mStem);
    const mCap = makeMesh(`master_fader_cap_${tag}`, faderCapGeo, matMasterCap);
    mCap.position.set(dx, 0.011 * S, 0);
    faderMasterOffset.add(mCap);
    const mStripe = makeMesh(`master_fader_stripe_${tag}`, faderStripeGeo, matFaderCap);
    mStripe.position.set(dx, 0.024 * S, 0);
    faderMasterOffset.add(mStripe);
  }

  // Large Machined Master Monitor Dial + Stereo LED Ladder
  const rDial = 0.024 * S;
  const dialGeo = makeLatheProfile([
    [0, 0], [rDial * 1.06, 0], [rDial, 0.006 * S], [rDial * 0.94, 0.024 * S], [rDial * 0.80, 0.028 * S], [0, 0.028 * S]
  ], 16);
  const masterDial = markNamedPart(makeMesh('master_monitor_dial', dialGeo, matMetal));
  masterDial.position.set(masterMidX, deckSurfaceY, -0.072 * S);
  deckGroup.add(masterDial);
  dialGeo.dispose();

  const dialPtr = makeMesh('master_dial_pointer', new THREE.BoxGeometry(0.0035 * S, 0.004 * S, rDial * 0.72), matMasterCap);
  dialPtr.position.set(masterMidX, deckSurfaceY + 0.029 * S, -0.072 * S - rDial * 0.25);
  deckGroup.add(dialPtr);

  const ledBarGeo = makeRoundedBox(0.010 * S, 0.005 * S, 0.006 * S, 0.0015 * S, 1, 2.5);
  const litLevels = Math.max(1, Math.round(faderLevel * 6));
  for (let row = 0; row < 6; row++) {
    const lz = -0.015 * S - row * 0.016 * S;
    const isLit = row < litLevels;
    const barMat = !isLit ? matRubber : (row < 3 ? matLedGreen : (row < 5 ? matLedAmber : matLedAccent));
    for (const [tag, lx] of [['l', masterBaseX - 0.007 * S], ['r', masterBaseX + 0.009 * S]]) {
      const bar = makeMesh(`master_led_${tag}_${row + 1}`, ledBarGeo, barMat, false);
      bar.position.set(lx, deckSurfaceY + 0.0025 * S, lz);
      deckGroup.add(bar);
    }
  }
  ledBarGeo.dispose();

  // Front-Right 1/4-inch Headphone Monitor Jack + Power Ring
  const rJack = 0.009 * S;
  const jackCollarGeo = new THREE.CylinderGeometry(rJack, rJack, 0.010 * S, 10);
  const jackCollar = markNamedPart(makeMesh('headphone_jack_collar', jackCollarGeo, matMetal));
  jackCollar.rotation.x = Math.PI * 0.5;
  jackCollar.position.set(L.baseW * 0.5 - 0.048 * S, L.footH + L.frontH * 0.5, L.halfD + 0.004 * S);
  animGroup.add(jackCollar);

  const jackBore = makeMesh('headphone_jack_bore', new THREE.CylinderGeometry(rJack * 0.52, rJack * 0.52, 0.012 * S, 8), matRubber);
  jackBore.rotation.x = Math.PI * 0.5;
  jackBore.position.set(L.baseW * 0.5 - 0.048 * S, L.footH + L.frontH * 0.5, L.halfD + 0.005 * S);
  animGroup.add(jackBore);
  jackCollarGeo.dispose();

  const pwrRing = makeMesh('power_indicator_ring', new THREE.TorusGeometry(0.008 * S, 0.0022 * S, 6, 12), matLedAccent, false);
  pwrRing.rotation.x = Math.PI * 0.5;
  pwrRing.position.set(masterMidX, deckSurfaceY + 0.002 * S, -0.132 * S);
  deckGroup.add(pwrRing);

  slotGeo.dispose(); faderCapGeo.dispose(); faderStemGeo.dispose(); faderStripeGeo.dispose();
  knobBodyGeo.dispose(); knobCapGeo.dispose(); knobPtrGeo.dispose(); padGeo.dispose(); ledGeo.dispose();

  // 7. Hinged Rear VU Meter Bridge (`lid_pivot` at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.bridgeHingeY, L.bridgeHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: 0.25
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'meter_bridge_offset', { rot: [-0.26, 0, 0] });

  const bridgeHousingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.bridgeW, L.bridgeH, L.bridgeD, 0.014 * S, 0.016 * S, 0.005 * S, { face: '+z' }
  ));
  const bridgeHousing = markNamedPart(makeMesh('vu_meter_bridge', bridgeHousingGeo, matChassis));
  bridgeHousing.position.set(0, L.bridgeH * 0.5, 0);
  lidOffset.add(bridgeHousing);
  bridgeHousingGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.036 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`bridge_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.bridgeW * 0.36), 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  mountSurfaceDecal('vu_meter_face', bridgeHousing, matVuDecal, [L.bridgeW - 0.034 * S, L.bridgeH - 0.028 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const vuGlassGeo = makeRoundedBox(L.bridgeW - 0.030 * S, L.bridgeH - 0.026 * S, 0.004 * S, 0.002 * S, 1, 2.5);
  const vuGlass = makeMesh('vu_meter_glass', vuGlassGeo, matGlassVu, false);
  vuGlass.position.set(0, L.bridgeH * 0.5, L.bridgeD * 0.5 - 0.004 * S);
  lidOffset.add(vuGlass);
  vuGlassGeo.dispose();

  // 8. Rear I/O Patchbay & Ventilation Louvers (back_34 Polish)
  const rXlr = 0.012 * S;
  const xlrBezelGeo = new THREE.CylinderGeometry(rXlr, rXlr, 0.010 * S, 10);
  const xlrBoreGeo = new THREE.CylinderGeometry(rXlr * 0.66, rXlr * 0.66, 0.012 * S, 8);
  const rearFaceZ = -L.halfD - 0.003 * S;
  for (let i = 0; i < L.channelCount; i++) {
    const cx = leftStripX + i * L.stripPitch;
    const bezel = makeMesh(`rear_xlr_bezel_${i + 1}`, xlrBezelGeo, matMetal);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(cx, L.footH + L.rearH * 0.56, rearFaceZ);
    animGroup.add(bezel);

    const bore = makeMesh(`rear_xlr_bore_${i + 1}`, xlrBoreGeo, matRubber);
    bore.rotation.x = Math.PI * 0.5;
    bore.position.set(cx, L.footH + L.rearH * 0.56, rearFaceZ - 0.002 * S);
    animGroup.add(bore);
  }
  xlrBezelGeo.dispose();
  xlrBoreGeo.dispose();

  const acInletGeo = makeRecessedPanel(0.044 * S, 0.030 * S, 0.016 * S, 0.005 * S, 0.010 * S, 0.002 * S, { face: '-z' });
  const acInlet = markNamedPart(makeMesh('rear_ac_inlet', acInletGeo, matRubber));
  acInlet.position.set(L.baseW * 0.5 - 0.068 * S, L.footH + L.rearH * 0.44, -L.halfD - 0.002 * S);
  animGroup.add(acInlet);
  acInletGeo.dispose();

  const pwrSwitch = makeMesh('rear_power_rocker', makeRoundedBox(0.016 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.6), matMasterCap);
  pwrSwitch.position.set(L.baseW * 0.5 - 0.112 * S, L.footH + L.rearH * 0.44, -L.halfD - 0.005 * S);
  animGroup.add(pwrSwitch);

  mountSurfaceDecal('rear_patchbay_label', chassisMesh, matRearDecal, [L.baseW * 0.82, L.rearH * 0.28], {
    face: '-z',
    offsetUV: [0, -L.rearH * 0.28],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.bridgeH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [leftStripX, L.footH + L.rearH * 0.56, -L.halfD - 0.010 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.5 - 0.048 * S, L.footH + L.frontH * 0.5, L.halfD + 0.010 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_mixer_console',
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