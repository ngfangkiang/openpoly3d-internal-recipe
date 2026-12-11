// Asset: multi_screen_rack | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Multi-tier studio broadcast & telemetry screen rack with pull-out control drawer and tilting display bank.

export const meta = {
  id: 'multi_screen_rack',
  name: 'Multi-Screen Monitor Rack',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'workstation_rig', 'articulated_screens', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['screen', 'rack', 'monitor', 'server', 'office', 'broadcast', 'workstation', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front console deck surface for keyboards, audio mixers, or coffee mugs',
    interior_socket: 'Pull-out control tray surface for switchers, tablets, or small props',
    top_stack: 'Top overhead crossbar mount for studio cameras, tally lights, or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_graphite',
      options: ['studio_graphite', 'arctic_lab', 'cyber_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.96,
      max: 1.52,
      step: 0.10
    },
    screenRows: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Dual-Tier Rack',
      values: { colorway: 'studio_graphite', accentColor: '', rackWidth: 1.24, screenRows: 2, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lab Monitor Stand',
      values: { colorway: 'arctic_lab', accentColor: '', rackWidth: 0.96, screenRows: 1, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Command Center 3x3 Wall',
      values: { colorway: 'cyber_obsidian', accentColor: '', rackWidth: 1.52, screenRows: 3, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Ops Telemetry Rack',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', rackWidth: 1.24, screenRows: 2, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Arctic Broadcast Array',
      values: { colorway: 'arctic_lab', accentColor: '#FF9E2C', rackWidth: 1.38, screenRows: 3, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ergonomic_studio_chair',
    'broadcast_audio_mixer',
    'rackmount_server_tower',
    'studio_boom_microphone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_graphite', 'arctic_lab', 'cyber_obsidian'], 'studio_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.96, 1.52, 1.24);
  const screenRows = clampInt(options.screenRows, 1, 3, 2);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, screenRows, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    studio_graphite: { chassis: '#3C434E', trim: '#B8C4D0', dark: '#262B33', rubber: '#1F2329', accent: '#00E5FF', screenBg: '#0E1A26' },
    arctic_lab:      { chassis: '#DCE4EC', trim: '#7E8C9C', dark: '#3A434F', rubber: '#2C313A', accent: '#2F6FD6', screenBg: '#0F1F2E' },
    cyber_obsidian:  { chassis: '#282D37', trim: '#5B6678', dark: '#1B1F27', rubber: '#161920', accent: '#FF3B6B', screenBg: '#161024' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_graphite;
  const accentHex = resolveHex(accentColor, pal.accent);

  const cols = rackWidth >= 1.15 ? 3 : 2;
  const baseW = rackWidth * S;
  const baseD = 0.54 * S;
  const footH = 0.062 * S;
  const plinthH = 0.045 * S;
  const cabH = 0.61 * S;
  const topThick = 0.042 * S;
  const tabletopY = footH + plinthH + cabH + topThick;
  const drawerW = baseW - 0.14 * S;
  const drawerH = 0.088 * S;
  const drawerD = baseD - 0.12 * S;
  const drawerY = tabletopY - topThick - drawerH * 0.5 - 0.014 * S;
  const drawerStroke = 0.28 * S;

  const uprightW = 0.056 * S;
  const uprightD = 0.068 * S;
  const uprightZ = -baseD * 0.22;
  const rowPitch = 0.34 * S;
  const monH = 0.295 * S;
  const monD = 0.044 * S;
  const monGap = 0.022 * S;
  const monW = cols === 3
    ? (baseW - 0.08 * S - monGap * 2) / 3
    : (baseW - 0.10 * S - monGap) / 2;
  const bankBaseY = tabletopY + 0.12 * S;
  const bankHeight = screenRows * rowPitch + 0.08 * S;
  const bankPivotY = bankBaseY + bankHeight * 0.45;
  const uprightTopY = bankBaseY + bankHeight + 0.04 * S;
  const wingAng = cols === 3 ? 0.175 : 0.0;

  const L = strictLayout({
    S, cols, screenRows, baseW, baseD, footH, plinthH, cabH, topThick, tabletopY,
    drawerW, drawerH, drawerD, drawerY, drawerStroke,
    uprightW, uprightD, uprightZ, rowPitch, monW, monH, monD, monGap,
    bankBaseY, bankHeight, bankPivotY, uprightTopY, wingAng,
    rFoot: 0.028 * S, rKnob: 0.012 * S, rCable: 0.011 * S
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matChassis = makeMat('mat_rack_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.48, metalness: 0.24, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_rack_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_rack_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_rack_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.38 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  const makeScreenMat = (name, modeIdx) => makeCanvasDecal(name, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(143, 211, 244, 0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 48); ctx2d.lineTo(gx, h - 22); ctx2d.stroke();
    }
    for (let gy = 56; gy < h - 20; gy += 36) {
      ctx2d.beginPath(); ctx2d.moveTo(20, gy); ctx2d.lineTo(w - 20, gy); ctx2d.stroke();
    }

    ctx2d.fillStyle = '#182A3D';
    ctx2d.fillRect(14, 14, w - 28, 28);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(14, 14, 10, 28);
    ctx2d.fillStyle = '#E8F4FF';
    ctx2d.font = 'bold 16px monospace';
    const titles = ['LIVE TELEMETRY // CH-01', 'MULTI-CAM MATRIX 4K', 'RACK SPECTRUM // SYNC'];
    ctx2d.fillText(titles[modeIdx % 3], 34, 34, w - 58);

    if (modeIdx % 3 === 0) {
      ctx2d.strokeStyle = accentHex;
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      for (let x = 24; x <= w - 24; x += 8) {
        const t = (x - 24) / (w - 48);
        const y = h * 0.58 + Math.sin(t * Math.PI * 5) * 34 + Math.cos(t * Math.PI * 11) * 14;
        if (x === 24) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
      ctx2d.fillStyle = '#FF9E2C';
      for (let i = 0; i < 6; i++) {
        const bh = 18 + ((i * 23) % 44);
        ctx2d.fillRect(w - 118 + i * 16, h - 26 - bh, 11, bh);
      }
    } else if (modeIdx % 3 === 1) {
      const cells = [[22, 54], [w * 0.5 + 6, 54], [22, h * 0.5 + 16], [w * 0.5 + 6, h * 0.5 + 16]];
      const cw = w * 0.5 - 28;
      const ch = h * 0.5 - 42;
      for (let i = 0; i < cells.length; i++) {
        const [cx, cy] = cells[i];
        ctx2d.strokeStyle = i === 0 ? accentHex : '#4C6A88';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(cx, cy, cw, ch);
        ctx2d.fillStyle = i === 0 ? '#FF3B6B' : '#56A846';
        ctx2d.beginPath(); ctx2d.arc(cx + 14, cy + 14, 5, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#CFE6FA';
        ctx2d.font = 'bold 13px monospace';
        ctx2d.fillText(`CAM 0${i + 1}`, cx + 26, cy + 19, cw - 34);
      }
    } else {
      const barCount = 14;
      const barW = (w - 64) / barCount;
      for (let i = 0; i < barCount; i++) {
        const pct = 0.25 + 0.65 * Math.abs(Math.sin(i * 0.68 + 0.4));
        const bh = (h - 96) * pct;
        ctx2d.fillStyle = pct > 0.72 ? '#FF9E2C' : accentHex;
        ctx2d.fillRect(32 + i * barW, h - 30 - bh, barW - 6, bh);
      }
    }
    ctx2d.strokeStyle = '#3A4D62';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.20,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const screenMats = [
    makeScreenMat('mat_rack_screen_0', 0),
    makeScreenMat('mat_rack_screen_1', 1),
    makeScreenMat('mat_rack_screen_2', 2)
  ];

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rack_chassis) matByName.mat_rack_chassis.color.set(p.chassis);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_dark) matByName.mat_rack_dark.color.set(p.dark);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_accent) {
      matByName.mat_rack_accent.color.set(aHex);
      setDayEmissive(matByName.mat_rack_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_rack_accent, aHex, 1.38);
    }
    for (let i = 0; i < 3; i++) {
      const sm = matByName[`mat_rack_screen_${i}`];
      if (sm) {
        setDayEmissive(sm, '#FFFFFF', 0.20);
        setNightEmissive(sm, '#FFFFFF', 1.15);
      }
    }
  });

  // 1. Lower Plinth, Leveling Casters & Continuous Skid Rails
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot, 0.018 * S],
    [L.rFoot * 0.62, 0.024 * S], [L.rFoot * 0.62, L.footH], [0, L.footH]
  ], 12);
  const footRingGeo = makeLatheProfile([
    [0, 0.016 * S], [L.rFoot * 1.06, 0.016 * S],
    [L.rFoot * 1.06, 0.032 * S], [0, 0.032 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const fx = sx * (L.baseW * 0.5 - 0.08 * S);
    for (const sz of [-1, 1]) {
      const fz = sz * (L.baseD * 0.5 - 0.075 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`rack_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`rack_foot_collar_${tag}`, footRingGeo, matTrim);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
    makeStrutBetween(
      `rack_skid_rail_${sx > 0 ? 'l' : 'r'}`,
      [fx, L.footH * 0.72, -L.baseD * 0.5 + 0.075 * S],
      [fx, L.footH * 0.72, L.baseD * 0.5 - 0.075 * S],
      0.016 * S, matDark, { parent: animGroup, embed: 0.012 * S }
    );
  }
  footGeo.dispose();
  footRingGeo.dispose();

  const basePlinth = markNamedPart(makeMesh(
    'rack_lower_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.016 * S, L.plinthH, L.baseD + 0.016 * S, 0.012 * S, 2, smoothVal)),
    matDark
  ));
  basePlinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(basePlinth);

  // 2. Lower Rack Cabinet (Recessed Front Bay + Rear Louvered Service Panel)
  const cabCenterY = L.footH + L.plinthH + L.cabH * 0.5;
  const cabBody = markNamedPart(makeMesh(
    'rack_cabinet_body',
    makeRecessedPanel(L.baseW, L.cabH, L.baseD, 0.052 * S, L.baseD * 0.52, 0.014 * S, { upAxis: '+z' }),
    matChassis
  ));
  cabBody.position.set(0, cabCenterY, 0);
  animGroup.add(cabBody);

  // Side accent trim rails & carrying handles
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideRail = makeMesh(
      `rack_side_bumper_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.cabH - 0.06 * S, 0.048 * S, 0.008 * S, 1, 2.8)),
      matTrim
    );
    sideRail.position.set(sx * (L.baseW * 0.5 + 0.006 * S), cabCenterY, L.baseD * 0.34);
    animGroup.add(sideRail);

    const sideVent = makeMesh(
      `rack_side_vent_${tag}`,
      makeRecessedPanel(0.022 * S, L.cabH * 0.52, L.baseD * 0.44, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
      matDark
    );
    sideVent.position.set(sx * (L.baseW * 0.5 + 0.004 * S), cabCenterY - 0.04 * S, -0.04 * S);
    animGroup.add(sideVent);
  }

  // 3U Server Blades inside front recessed bay (below keyboard drawer)
  const bladeW = L.baseW - 0.13 * S;
  const bladeH = 0.135 * S;
  const bladeD = 0.036 * S;
  const bladeZ = L.baseD * 0.5 - 0.058 * S;
  const knobGeo = makeLatheProfile([[0, 0], [L.rKnob, 0], [L.rKnob * 0.85, 0.018 * S], [0, 0.018 * S]], 10);

  for (let bi = 0; bi < 2; bi++) {
    const by = L.footH + L.plinthH + 0.12 * S + bi * (bladeH + 0.028 * S);
    const blade = markNamedPart(makeMesh(
      `rack_server_blade_${bi + 1}`,
      bakeConvexEdgeHighlight(makeRoundedBox(bladeW, bladeH, bladeD, 0.008 * S, 2, 2.6)),
      matDark
    ));
    blade.position.set(0, by, bladeZ);
    animGroup.add(blade);

    const grill = makeMesh(
      `rack_blade_grill_${bi + 1}`,
      makeRecessedPanel(bladeW * 0.52, bladeH * 0.58, 0.014 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
      matChassis
    );
    grill.position.set(-bladeW * 0.16, by, bladeZ + bladeD * 0.5 + 0.002 * S);
    animGroup.add(grill);

    const statusLed = makeMesh(
      `rack_blade_led_${bi + 1}`,
      makeRoundedBox(0.065 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.4),
      matAccent, false
    );
    statusLed.position.set(bladeW * 0.28, by + 0.022 * S, bladeZ + bladeD * 0.5 + 0.004 * S);
    animGroup.add(statusLed);

    for (let ki = 0; ki < 2; ki++) {
      const knob = makeMesh(`rack_blade_knob_${bi + 1}_${ki + 1}`, knobGeo, matTrim);
      knob.rotation.x = Math.PI * 0.5;
      knob.position.set(bladeW * 0.24 + ki * 0.045 * S, by - 0.024 * S, bladeZ + bladeD * 0.5);
      animGroup.add(knob);
    }

    for (const sx of [-1, 1]) {
      const pull = makeMesh(
        `rack_blade_pull_${bi + 1}_${sx > 0 ? 'l' : 'r'}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, bladeH * 0.68, 0.028 * S, 0.005 * S, 1, 2.6)),
        matTrim
      );
      pull.position.set(sx * (bladeW * 0.5 - 0.024 * S), by, bladeZ + bladeD * 0.5 + 0.010 * S);
      animGroup.add(pull);
    }
  }
  knobGeo.dispose();

  // Rear Service Panel, Dual Cooling Fans & Power Bus (Back 3/4 Detail)
  const rearServiceBay = markNamedPart(makeMesh(
    'rack_rear_service_panel',
    makeRecessedPanel(L.baseW - 0.12 * S, L.cabH - 0.09 * S, 0.032 * S, 0.028 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }),
    matDark
  ));
  rearServiceBay.position.set(0, cabCenterY, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(rearServiceBay);

  const fanRingGeo = new THREE.TorusGeometry(0.082 * S, 0.014 * S, 8, 16);
  for (const [fi, fx] of [[-L.baseW * 0.22], [L.baseW * 0.22]].map((v, idx) => [idx + 1, v[0]])) {
    const fanRing = makeMesh(`rack_rear_fan_ring_${fi}`, fanRingGeo, matTrim);
    fanRing.position.set(fx, cabCenterY + 0.06 * S, -L.baseD * 0.5 - 0.018 * S);
    const fanHub = makeMesh(`rack_rear_fan_hub_${fi}`, makeRoundedBox(0.044 * S, 0.044 * S, 0.020 * S, 0.012 * S, 1, 2.2), matChassis);
    fanHub.position.set(fx, cabCenterY + 0.06 * S, -L.baseD * 0.5 - 0.016 * S);
    animGroup.add(fanRing, fanHub);
  }
  fanRingGeo.dispose();

  for (let vi = 0; vi < 4; vi++) {
    const louver = makeMesh(
      `rack_rear_louver_${vi + 1}`,
      makeRoundedBox(L.baseW * 0.66, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.6),
      matChassis
    );
    louver.position.set(0, L.footH + L.plinthH + 0.10 * S + vi * 0.036 * S, -L.baseD * 0.5 - 0.016 * S);
    louver.rotation.x = 0.22;
    animGroup.add(louver);
  }

  // Console Tabletop Deck & Rubber Work Mat
  const consoleDeck = markNamedPart(makeMesh(
    'rack_console_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.036 * S, L.topThick, L.baseD + 0.044 * S, 0.014 * S, 2, smoothVal)),
    matChassis
  ));
  consoleDeck.position.set(0, L.tabletopY - L.topThick * 0.5, 0.010 * S);
  animGroup.add(consoleDeck);

  const deckMat = makeMesh(
    'rack_console_rubber_mat',
    makeRoundedBox(L.baseW * 0.72, 0.009 * S, L.baseD * 0.44, 0.004 * S, 1, 2.5),
    matRubber
  );
  deckMat.position.set(0, L.tabletopY + 0.0045 * S, L.baseD * 0.22);
  animGroup.add(deckMat);

  // 3. Prismatic Pull-Out Control & Keyboard Drawer (Zeroed Pivot + Offset Sink)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_kbd_pivot', animGroup, [0, L.drawerY, L.baseD * 0.5 - 0.03 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_kbd_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerTray = markNamedPart(makeMesh(
    'rack_kbd_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.68, 0.006 * S, { upAxis: '+y' }),
    matDark
  ));
  drawerTray.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh(
    'rack_kbd_drawer_face',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.024 * S, 0.008 * S, 2, 2.5)),
    matChassis
  );
  drawerFace.position.set(0, 0, 0.008 * S);
  const drawerHandle = makeMesh(
    'rack_kbd_drawer_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
    matTrim
  );
  drawerHandle.position.set(0, 0, 0.026 * S);

  const kbdDeck = makeMesh(
    'rack_kbd_keybed',
    makeRoundedBox(L.drawerW * 0.58, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.6),
    matRubber
  );
  kbdDeck.position.set(-L.drawerW * 0.12, 0.004 * S, -0.11 * S);
  const jogWheel = makeMesh(
    'rack_kbd_jog_wheel',
    makeLatheProfile([[0, 0], [0.036 * S, 0], [0.034 * S, 0.022 * S], [0, 0.022 * S]], 12),
    matTrim
  );
  jogWheel.position.set(L.drawerW * 0.28, -0.004 * S, -0.11 * S);
  drawerOff.add(drawerTray, drawerFace, drawerHandle, kbdDeck, jogWheel);

  // 4. Dual Extruded Rack Uprights, Overhead Tally Bar & Cable Harnesses
  const uprightH = L.uprightTopY - L.tabletopY + 0.04 * S;
  const uprightSpanX = L.baseW * 0.34;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ux = sx * uprightSpanX;
    const post = markNamedPart(makeMesh(
      `rack_upright_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, uprightH, L.uprightD, 0.012 * S, 2, 2.6)),
      matTrim
    ));
    post.position.set(ux, L.tabletopY + uprightH * 0.5 - 0.02 * S, L.uprightZ);
    animGroup.add(post);

    const gusset = makeMesh(
      `rack_upright_gusset_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW + 0.028 * S, 0.055 * S, 0.14 * S, 0.010 * S, 1, 2.6)),
      matDark
    );
    gusset.position.set(ux, L.tabletopY + 0.022 * S, L.uprightZ);
    animGroup.add(gusset);

    const cableTube = makeMesh(
      `rack_rear_harness_${tag}`,
      makeTaperedTube([
        [ux, L.tabletopY - 0.02 * S, L.uprightZ - 0.045 * S],
        [ux, L.tabletopY + uprightH * 0.35, L.uprightZ - 0.068 * S],
        [ux, L.tabletopY + uprightH * 0.72, L.uprightZ - 0.056 * S],
        [ux, L.uprightTopY - 0.06 * S, L.uprightZ - 0.032 * S]
      ], L.rCable, 12, 8, { capEnds: true }),
      matRubber
    );
    animGroup.add(cableTube);
  }

  const topCrossbar = markNamedPart(makeMesh(
    'rack_top_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.046 * S, 0.064 * S, 0.012 * S, 2, 2.6)),
    matDark
  ));
  topCrossbar.position.set(0, L.uprightTopY, L.uprightZ);
  animGroup.add(topCrossbar);

  const tallyStrip = makeMesh(
    'rack_top_tally_led',
    makeRoundedBox(L.baseW * 0.42, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.4),
    matAccent, false
  );
  tallyStrip.position.set(0, L.uprightTopY + 0.004 * S, L.uprightZ + 0.032 * S);
  animGroup.add(tallyStrip);

  // 5. Articulated Multi-Screen Array Pivot (Zeroed Rest Pose + Safe Tilt Range)
  const screenBankPivot = markNamedPart(mountPivotAtLocal('screen_bank_pivot', animGroup, [0, L.bankPivotY, L.uprightZ + 0.055 * S], {
    role: 'display_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-12, 10] }
  }));
  const screenBankOff = makeOffsetGroup(screenBankPivot, 'screen_bank_offset', { rot: [-0.04, 0, 0] });

  const vesaGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, L.monD, 0.012 * S, 2, smoothVal));
  const bezelFrameGeo = makeRecessedPanel(L.monW, L.monH, 0.018 * S, 0.018 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const scrW = L.monW - 0.044 * S;
  const scrH = L.monH - 0.044 * S;
  const screenPlateGeo = makeRoundedBox(scrW, scrH, 0.008 * S, 0.003 * S, 1, 2.8);

  const barW = L.baseW * 0.88;
  for (let r = 0; r < L.screenRows; r++) {
    const rowLocalY = (L.bankBaseY + 0.04 * S + (r + 0.5) * L.rowPitch) - L.bankPivotY;
    const railBar = makeMesh(
      `rack_mount_rail_r${r + 1}`,
      bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.034 * S, 0.032 * S, 0.008 * S, 1, 2.6)),
      matDark
    );
    railBar.position.set(0, rowLocalY, -0.022 * S);
    screenBankOff.add(railBar);

    for (let c = 0; c < L.cols; c++) {
      const monGroup = makeGroup(`monitor_r${r + 1}_c${c + 1}`);
      let mx = 0;
      let mz = 0.034 * S;
      let rotY = 0;

      if (L.cols === 3) {
        const slot = c - 1;
        if (slot !== 0) {
          mx = slot * (L.monW * 0.5 + L.monGap + L.monW * 0.5 * Math.cos(L.wingAng));
          mz = 0.034 * S + L.monW * 0.5 * Math.sin(L.wingAng);
          rotY = -slot * L.wingAng;
        }
      } else {
        const slot = c === 0 ? -1 : 1;
        mx = slot * (L.monW * 0.5 + L.monGap * 0.5);
      }

      monGroup.position.set(mx, rowLocalY, mz);
      monGroup.rotation.set(0, rotY, 0);

      const vesa = makeMesh(`mon_vesa_r${r + 1}_c${c + 1}`, vesaGeo, matTrim);
      vesa.position.set(0, 0, -L.monD * 0.5 - 0.014 * S);

      const housing = markNamedPart(makeMesh(`mon_housing_r${r + 1}_c${c + 1}`, housingGeo, matChassis));
      const bezel = makeMesh(`mon_bezel_r${r + 1}_c${c + 1}`, bezelFrameGeo, matDark);
      bezel.position.set(0, 0, L.monD * 0.5 + 0.004 * S);

      const plate = makeMesh(`mon_plate_r${r + 1}_c${c + 1}`, screenPlateGeo, matRubber);
      plate.position.set(0, 0, L.monD * 0.5 + 0.002 * S);

      const powerDot = makeMesh(
        `mon_led_r${r + 1}_c${c + 1}`,
        makeRoundedBox(0.020 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.4),
        matAccent, false
      );
      powerDot.position.set(L.monW * 0.36, -L.monH * 0.5 + 0.009 * S, L.monD * 0.5 + 0.014 * S);

      monGroup.add(vesa, housing, bezel, plate, powerDot);
      screenBankOff.add(monGroup);

      mountSurfaceDecal(
        `mon_screen_decal_r${r + 1}_c${c + 1}`,
        plate,
        screenMats[(r * L.cols + c) % 3],
        [scrW * 0.96, scrH * 0.96],
        { face: '+z', surfaceOffset: 0.003 * S, parent: monGroup }
      );
    }
  }
  vesaGeo.dispose();
  housingGeo.dispose();
  bezelFrameGeo.dispose();
  screenPlateGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.tabletopY, L.baseD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0.012 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.uprightTopY + 0.024 * S, L.uprightZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([basePlinth, cabBody, consoleDeck], {
    name: 'col_rack_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(screenBankOff, {
    name: 'col_rack_screens',
    type: 'box',
    parentNode: screenBankOff,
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