// Asset: birchwood_cajon_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism (snare throw-off lever_pivot)
// Proportions: 0.48m ergonomic percussion seat height | Baltic birch tapa + rear bass-reflex port + optional stage kit

export const meta = {
  id: 'birchwood_cajon_drum',
  name: 'Birchwood Cajon Drum',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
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
  affordances: ['seating_stool', 'percussion_instrument', 'snare_toggle_lever', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'cajon', 'drum', 'percussion', 'birchwood', 'acoustic', 'instrument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Top padded seat surface for a seated percussionist',
    top_stack: 'Top center surface for resting brushes, shakers, or small stage props',
    soundport_fx: 'Rear circular bass-reflex soundport for acoustic pulse VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_birch',
      options: ['natural_birch', 'smoked_ebony', 'sunburst_maple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.44,
      max: 0.52,
      step: 0.02
    },
    hasStageKit: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.90,
      max: 1.06,
      step: 0.02
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Baltic Birch',
      values: { colorway: 'natural_birch', accentColor: '', drumHeight: 0.48, hasStageKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Acoustic Box',
      values: { colorway: 'natural_birch', accentColor: '', drumHeight: 0.44, hasStageKit: false, openAmount: 0.0, nightMode: false, scale: 0.92 }
    },
    grand_max: {
      label: 'Pro Stage Sunburst',
      values: { colorway: 'sunburst_maple', accentColor: '', drumHeight: 0.52, hasStageKit: true, openAmount: 0.8, nightMode: false, scale: 1.02 }
    },
    night_or_state: {
      label: 'Late-Night Club Set',
      values: { colorway: 'smoked_ebony', accentColor: '#FF9E2C', drumHeight: 0.48, hasStageKit: true, openAmount: 1.0, nightMode: true, scale: 0.98 }
    },
    alt_silhouette: {
      label: 'Minimal Ebony Studio',
      values: { colorway: 'smoked_ebony', accentColor: '#00E5FF', drumHeight: 0.50, hasStageKit: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'acoustic_stage_amplifier',
    'studio_boom_mic_stand',
    'wooden_percussion_stool',
    'stage_wedge_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_birch', 'smoked_ebony', 'sunburst_maple'], 'natural_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.44, 0.52, 0.48);
  const hasStageKit = options.hasStageKit !== undefined ? Boolean(options.hasStageKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.90, 1.06, 1.0);

  setAppliedOptions({ colorway, accentColor, drumHeight, hasStageKit, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    natural_birch:  { body: '#D9B685', tapa: '#E8CC9E', trim: '#6B4628', rubber: '#282C33', brass: '#D4A24C', steel: '#9AA6B4', glow: '#FF9E2C' },
    smoked_ebony:   { body: '#46382E', tapa: '#7A5B41', trim: '#2A211B', rubber: '#20242A', brass: '#E2B45A', steel: '#8B96A4', glow: '#00E5FF' },
    sunburst_maple: { body: '#A86432', tapa: '#DFA85F', trim: '#562D16', rubber: '#2B2826', brass: '#DFAD4F', steel: '#A8B4C2', glow: '#FF7B29' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_birch;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.022 * S;
  const padH = 0.014 * S;
  const totalH = drumHeight * S;
  const bodyH = totalH - footH - padH;
  const bodyW = 0.31 * S;
  const bodyD = 0.32 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const tapaThick = 0.012 * S;
  const tapaZ = bodyD * 0.5 + tapaThick * 0.5 - 0.003 * S;
  const seatTopY = footH + bodyH + padH;
  const rPortOuter = 0.072 * S;
  const rPortInner = 0.056 * S;
  const portY = footH + bodyH * 0.44;
  const leverY = footH + bodyH * 0.62;
  const leverZ = 0.03 * S;

  const L = strictLayout({
    S, footH, padH, totalH, bodyH, bodyW, bodyD, bodyCenterY,
    tapaThick, tapaZ, seatTopY, rPortOuter, rPortInner, portY, leverY, leverZ
  });

  const smoothVal = Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4));

  const matBirchBody = makeMat('mat_cajon_birch', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTapaFace = makeMat('mat_cajon_tapa', 'primary_surface', {
    color: pal.tapa, roughness: 0.64, metalness: 0.02, microKind: 'wood'
  });
  const matWalnutTrim = makeMat('mat_cajon_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_cajon_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_cajon_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_cajon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCavity = makeMat('mat_cajon_cavity', 'secondary_trim', {
    color: '#171412', roughness: 0.92, metalness: 0.0
  });
  const matGlow = makeMat('mat_cajon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_birch;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cajon_birch) matByName.mat_cajon_birch.color.set(p.body);
    if (matByName.mat_cajon_tapa) matByName.mat_cajon_tapa.color.set(p.tapa);
    if (matByName.mat_cajon_trim) matByName.mat_cajon_trim.color.set(p.trim);
    if (matByName.mat_cajon_rubber) matByName.mat_cajon_rubber.color.set(p.rubber);
    if (matByName.mat_cajon_brass) matByName.mat_cajon_brass.color.set(p.brass);
    if (matByName.mat_cajon_steel) matByName.mat_cajon_steel.color.set(p.steel);
    if (matByName.mat_cajon_glow) {
      matByName.mat_cajon_glow.color.set(g);
      setDayEmissive(matByName.mat_cajon_glow, g, 0.22);
      setNightEmissive(matByName.mat_cajon_glow, g, 1.45);
    }
  });

  // 1. Primary Resonant Birchwood Shell
  const bodyGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.016 * S, 2, smoothVal);
  const bodyMesh = markNamedPart(makeMesh('cajon_birch_body', bodyGeo, matBirchBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Front Tapa Playing Plate (+Z) & Perimeter Brass Screws
  const tapaGeo = makeRoundedBox(L.bodyW - 0.014 * S, L.bodyH - 0.014 * S, L.tapaThick, 0.005 * S, 2, 2.5);
  const tapaMesh = markNamedPart(makeMesh('cajon_front_tapa', tapaGeo, matTapaFace));
  tapaMesh.position.set(0, L.bodyCenterY, L.tapaZ);
  animGroup.add(tapaMesh);
  tapaGeo.dispose();

  const rScrew = 0.0065 * S;
  const screwGeo = makeLatheProfile([
    [0, 0], [rScrew, 0], [rScrew, 0.003 * S], [rScrew * 0.65, 0.0055 * S], [0, 0.006 * S]
  ], 8);
  const screwHalfW = L.bodyW * 0.5 - 0.028 * S;
  const screwHalfH = L.bodyH * 0.5 - 0.028 * S;
  const screwCoords = [
    [-screwHalfW, screwHalfH], [-screwHalfW * 0.34, screwHalfH], [screwHalfW * 0.34, screwHalfH], [screwHalfW, screwHalfH],
    [-screwHalfW, -screwHalfH], [-screwHalfW * 0.34, -screwHalfH], [screwHalfW * 0.34, -screwHalfH], [screwHalfW, -screwHalfH],
    [-screwHalfW, screwHalfH * 0.33], [-screwHalfW, -screwHalfH * 0.33],
    [screwHalfW, screwHalfH * 0.33], [screwHalfW, -screwHalfH * 0.33]
  ];
  for (const [idx, [sx, sy]] of screwCoords.entries()) {
    const screw = makeMesh(`cajon_tapa_screw_${idx + 1}`, screwGeo, matBrass);
    screw.rotation.x = Math.PI * 0.5;
    screw.position.set(sx, L.bodyCenterY + sy, L.tapaZ + L.tapaThick * 0.5 - 0.001 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // Front Tapa Laser-Etched Acoustic Emblem Decal
  const matTapaDecal = makeCanvasDecal('mat_cajon_tapa_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.44;
    ctx2d.strokeStyle = 'rgba(72, 42, 18, 0.82)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 74, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 52, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(92, 54, 24, 0.78)';
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * 63, cy + Math.sin(a) * 63);
      ctx2d.rotate(a);
      ctx2d.fillRect(-5, -2.5, 10, 5);
      ctx2d.restore();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = 'rgba(72, 42, 18, 0.85)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.74);
    ctx2d.lineTo(w * 0.84, h * 0.74);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(64, 36, 16, 0.90)';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BALTIC BIRCH', cx, h * 0.83, w * 0.78);
    ctx2d.font = '600 15px sans-serif';
    ctx2d.fillText('ACOUSTIC SERIES', cx, h * 0.91, w * 0.74);
  }, { width: 256, height: 320, roughness: 0.68, metalness: 0.04 });
  mountSurfaceDecal('cajon_tapa_emblem', tapaMesh, matTapaDecal, [L.bodyW * 0.66, L.bodyH * 0.62], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Luthier Corner Splines & Top/Bottom Binding Trim
  const splineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.bodyH - 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const spline = makeMesh(`cajon_corner_spline_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, splineGeo, matWalnutTrim);
      spline.position.set(sx * (L.bodyW * 0.5 - 0.006 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.006 * S));
      animGroup.add(spline);
    }
  }
  splineGeo.dispose();

  // 4. Ergonomic Non-Slip Seat Pad (+Y Top)
  const seatRimGeo = makeRoundedBox(L.bodyW - 0.024 * S, L.padH * 0.55, L.bodyD - 0.024 * S, 0.006 * S, 2, 2.4);
  const seatRim = makeMesh('cajon_seat_rim', seatRimGeo, matWalnutTrim);
  seatRim.position.set(0, L.footH + L.bodyH + L.padH * 0.22, 0);
  animGroup.add(seatRim);
  seatRimGeo.dispose();

  const seatPadGeo = makeRoundedBox(L.bodyW - 0.042 * S, L.padH, L.bodyD - 0.042 * S, 0.008 * S, 2, 2.3);
  const seatPad = markNamedPart(makeMesh('cajon_seat_pad', seatPadGeo, matRubber));
  seatPad.position.set(0, L.footH + L.bodyH + L.padH * 0.5, 0);
  animGroup.add(seatPad);
  seatPadGeo.dispose();

  // 5. Four Turned Rubber Isolation Feet + Brass Mounting Washers
  const rFootBot = 0.022 * S;
  const rFootTop = 0.026 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot * 1.04, 0.004 * S], [rFootTop, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  const washerGeo = makeLatheProfile([
    [0, 0], [rFootTop + 0.004 * S, 0], [rFootTop + 0.004 * S, 0.005 * S], [0, 0.005 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.046 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.046 * S);
      const foot = makeMesh(`cajon_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const washer = makeMesh(`cajon_foot_washer_${tag}`, washerGeo, matBrass);
      washer.position.set(fx, L.footH - 0.003 * S, fz);
      animGroup.add(foot, washer);
    }
  }
  footGeo.dispose();
  washerGeo.dispose();

  // 6. Rear Face (-Z): Bass-Reflex Soundport, Internal Snare Wires, Battens & Maker Badge
  const portBezelGeo = makeLatheProfile([
    [L.rPortInner, 0],
    [L.rPortOuter, 0],
    [L.rPortOuter, 0.010 * S],
    [L.rPortInner + 0.007 * S, 0.015 * S],
    [L.rPortInner, 0.008 * S],
    [L.rPortInner, 0]
  ], 20);
  const portBezel = markNamedPart(makeMesh('cajon_rear_soundport', portBezelGeo, matWalnutTrim));
  portBezel.rotation.x = -Math.PI * 0.5;
  portBezel.position.set(0, L.portY, -L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(portBezel);
  portBezelGeo.dispose();

  const portBrassTrimGeo = makeLatheProfile([
    [L.rPortOuter - 0.004 * S, 0.006 * S],
    [L.rPortOuter + 0.004 * S, 0.006 * S],
    [L.rPortOuter + 0.004 * S, 0.012 * S],
    [L.rPortOuter - 0.004 * S, 0.012 * S],
    [L.rPortOuter - 0.004 * S, 0.006 * S]
  ], 20);
  const portBrassTrim = makeMesh('cajon_soundport_brass_ring', portBrassTrimGeo, matBrass);
  portBrassTrim.rotation.x = -Math.PI * 0.5;
  portBrassTrim.position.set(0, L.portY, -L.bodyD * 0.5 + 0.002 * S);
  animGroup.add(portBrassTrim);
  portBrassTrimGeo.dispose();

  const cavityDiscGeo = makeLatheProfile([
    [0, 0], [L.rPortInner + 0.002 * S, 0], [L.rPortInner + 0.002 * S, 0.005 * S], [0, 0.005 * S]
  ], 18);
  const cavityDisc = makeMesh('cajon_soundport_cavity', cavityDiscGeo, matCavity, false);
  cavityDisc.rotation.x = -Math.PI * 0.5;
  cavityDisc.position.set(0, L.portY, -L.bodyD * 0.5 - 0.001 * S);
  animGroup.add(cavityDisc);
  cavityDiscGeo.dispose();

  for (const [wIdx, wx] of [-0.018, 0.0, 0.018].entries()) {
    makeStrutBetween(
      `cajon_snare_wire_${wIdx + 1}`,
      [wx * S - 0.012 * S, L.portY - L.rPortInner * 0.78, -L.bodyD * 0.5 - 0.007 * S],
      [wx * S + 0.012 * S, L.portY + L.rPortInner * 0.78, -L.bodyD * 0.5 - 0.007 * S],
      0.0022 * S, matSteel, { parent: animGroup, embed: 0.002 * S, shadow: false }
    );
  }

  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.052 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  for (const [bIdx, by] of [L.footH + L.bodyH - 0.052 * S, L.footH + 0.052 * S].entries()) {
    const batten = makeMesh(`cajon_rear_batten_${bIdx + 1}`, battenGeo, matWalnutTrim);
    batten.position.set(0, by, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const badgeMesh = markNamedPart(makeMesh('cajon_rear_maker_plate', badgeGeo, matBrass));
  badgeMesh.position.set(0, L.footH + 0.105 * S, -L.bodyD * 0.5 - 0.003 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_cajon_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2116';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B45A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 01 · BIRCH', w * 0.5, h * 0.52, w - 24);
  }, { width: 192, height: 64, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('cajon_rear_maker_label', badgeMesh, matMakerDecal, [0.104 * S, 0.028 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Side (+X) Articulated Snare Throw-Off Mechanism (lever_pivot)
  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.115 * S, 0.056 * S, 0.005 * S, 1, 2.8));
  const escutcheon = markNamedPart(makeMesh('cajon_snare_escutcheon', escutcheonGeo, matSteel));
  escutcheon.position.set(L.bodyW * 0.5 + 0.003 * S, L.leverY, L.leverZ);
  animGroup.add(escutcheon);
  escutcheonGeo.dispose();

  const leverHubGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.010 * S, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const leverHub = makeMesh('cajon_snare_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverHub.position.set(L.bodyW * 0.5 + 0.006 * S, L.leverY - 0.018 * S, L.leverZ);
  animGroup.add(leverHub);
  leverHubGeo.dispose();

  const snareLed = makeMesh('cajon_snare_led', new THREE.SphereGeometry(0.0065 * S, 8, 6), matGlow, false);
  snareLed.position.set(L.bodyW * 0.5 + 0.010 * S, L.leverY + 0.036 * S, L.leverZ);
  animGroup.add(snareLed);

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.bodyW * 0.5 + 0.016 * S, L.leverY - 0.018 * S, L.leverZ],
    {
      role: 'snare_throw_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 0] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const leverArm = markNamedPart(makeMesh('cajon_snare_lever_arm', leverArmGeo, matBrass));
  leverArm.position.set(0.005 * S, 0.032 * S, 0);
  leverOff.add(leverArm);
  leverArmGeo.dispose();

  const rKnob = 0.013 * S;
  const leverKnobGeo = makeLatheProfile([
    [0, -rKnob * 0.8], [rKnob, -rKnob * 0.3], [rKnob, rKnob * 0.4], [rKnob * 0.65, rKnob * 0.9], [0, rKnob]
  ], 10);
  const leverKnob = makeMesh('cajon_snare_lever_knob', leverKnobGeo, matRubber);
  leverKnob.position.set(0.008 * S, 0.072 * S, 0);
  leverOff.add(leverKnob);
  leverKnobGeo.dispose();

  // 8. Structure Toggle: Stage Kit (Side Castanet Block on -X + Clip-On Rear Stage Mic)
  if (hasStageKit) {
    const castY = L.footH + L.bodyH * 0.66;
    const castBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.085 * S, 0.095 * S, 0.005 * S, 1, 2.7));
    const castBracket = markNamedPart(makeMesh('cajon_castanet_base', castBracketGeo, matWalnutTrim));
    castBracket.position.set(-L.bodyW * 0.5 - 0.006 * S, castY, 0.02 * S);
    animGroup.add(castBracket);
    castBracketGeo.dispose();

    const clapperGeo = makeRoundedBox(0.014 * S, 0.068 * S, 0.072 * S, 0.006 * S, 2, 2.3);
    const clapper = markNamedPart(makeMesh('cajon_castanet_clapper', clapperGeo, matTapaFace));
    clapper.position.set(-L.bodyW * 0.5 - 0.022 * S, castY - 0.004 * S, 0.02 * S);
    clapper.rotation.z = 0.14;
    animGroup.add(clapper);
    clapperGeo.dispose();

    const jingleGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.018 * S, 0.0035 * S], [0.008 * S, 0.006 * S], [0, 0.006 * S]
    ], 12);
    for (const [jIdx, jz] of [-0.018, 0.058].entries()) {
      const jingle = makeMesh(`cajon_side_jingle_${jIdx + 1}`, jingleGeo, matBrass);
      jingle.rotation.z = Math.PI * 0.5;
      jingle.position.set(-L.bodyW * 0.5 - 0.016 * S, castY - 0.056 * S, jz * S);
      animGroup.add(jingle);
    }
    jingleGeo.dispose();

    // Clip-On Rear Stage Condenser Mic (anchored on -X/-Z corner rim, aimed at soundport)
    const clipX = -L.bodyW * 0.5 + 0.024 * S;
    const clipY = L.footH + L.bodyH * 0.28;
    const clipZ = -L.bodyD * 0.5 - 0.005 * S;
    const micClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.028 * S, 0.005 * S, 1, 2.8));
    const micClip = markNamedPart(makeMesh('cajon_mic_rim_clip', micClipGeo, matSteel));
    micClip.position.set(clipX, clipY, clipZ);
    animGroup.add(micClip);
    micClipGeo.dispose();

    const neckPts = [
      [clipX, clipY, clipZ - 0.008 * S],
      [clipX - 0.024 * S, clipY + 0.036 * S, clipZ - 0.052 * S],
      [clipX + 0.018 * S, L.portY - 0.010 * S, clipZ - 0.092 * S],
      [-0.048 * S, L.portY, clipZ - 0.088 * S]
    ];
    const neckGeo = makeTaperedTube(neckPts, 0.0055 * S, 14, 8);
    const neckMesh = makeMesh('cajon_mic_gooseneck', neckGeo, matRubber);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    const rMic = 0.015 * S;
    const micBodyGeo = makeLatheProfile([
      [0, -0.028 * S], [rMic * 0.72, -0.028 * S], [rMic, 0.012 * S], [rMic * 0.92, 0.024 * S], [0, 0.026 * S]
    ], 12);
    const micHead = markNamedPart(makeMesh('cajon_stage_mic_head', micBodyGeo, matSteel));
    micHead.position.set(-0.044 * S, L.portY, clipZ - 0.084 * S);
    micHead.rotation.set(Math.PI * 0.5, 0, -0.45);
    animGroup.add(micHead);
    micBodyGeo.dispose();

    const micRingGeo = new THREE.TorusGeometry(rMic * 0.96, 0.0028 * S, 6, 14);
    const micRing = makeMesh('cajon_mic_status_ring', micRingGeo, matGlow, false);
    micRing.position.set(-0.046 * S, L.portY, clipZ - 0.086 * S);
    micRing.rotation.set(0, -0.45, 0);
    animGroup.add(micRing);
    micRingGeo.dispose();
  }

  // 9. Sockets & Analytical Collider
  addSocket('seat_point', animGroup, [0, L.seatTopY, 0], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.seatTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('soundport_fx', animGroup, [0, L.portY, -L.bodyD * 0.5 - 0.016 * S], [0, Math.PI, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_cajon_body',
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