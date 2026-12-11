// Asset: paneled_beach_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted pillowed vinyl gores, heat-welded meridian ribs, polar caps, air valve, and woven beach cradle ring.

export const meta = {
  id: 'paneled_beach_ball',
  name: 'Paneled Beach Ball',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'physics_prop', 'bounce_toy', 'customizable_colorway'],
  sceneTags: ['beach', 'summer', 'ball', 'inflatable', 'casual', 'minigame', 'pool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top polar cap anchor for stacking miniature beach props or VFX signifiers',
    vfx_anchor: 'Upper-front surface mount for water splash, sparkle, or bounce VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_retro',
      options: ['classic_retro', 'tropical_sunset', 'ocean_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.42,
      max: 0.90,
      step: 0.04
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 6,
      max: 10,
      step: 2
    },
    hasDisplayRing: {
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
      label: 'Classic 6-Panel Beach Ball',
      values: { colorway: 'classic_retro', accentColor: '', ballDiameter: 0.62, panelCount: 6, hasDisplayRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pool Ball',
      values: { colorway: 'ocean_pastel', accentColor: '', ballDiameter: 0.46, panelCount: 6, hasDisplayRing: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Giant 10-Panel Carnival Ball',
      values: { colorway: 'tropical_sunset', accentColor: '', ballDiameter: 0.86, panelCount: 10, hasDisplayRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Pool Party Glow Ball',
      values: { colorway: 'ocean_pastel', accentColor: '#00E5FF', ballDiameter: 0.66, panelCount: 8, hasDisplayRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: '8-Panel Sunset Free Ball',
      values: { colorway: 'tropical_sunset', accentColor: '#FF9E2C', ballDiameter: 0.70, panelCount: 8, hasDisplayRing: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'striped_beach_umbrella',
    'inflatable_flamingo_float',
    'wooden_surfboard_rack',
    'woven_beach_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_retro', 'tropical_sunset', 'ocean_pastel'], 'classic_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ballDiameter = clamp(options.ballDiameter, 0.42, 0.90, 0.62);
  const rawPanels = clampInt(options.panelCount, 6, 10, 6);
  const panelCount = rawPanels % 2 === 0 ? rawPanels : rawPanels - 1;
  const hasDisplayRing = options.hasDisplayRing !== undefined ? Boolean(options.hasDisplayRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballDiameter, panelCount, hasDisplayRing, nightMode, scale: scaleVal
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
    classic_retro: {
      panelA: '#E63946',
      panelB: '#2F6FD6',
      panelC: '#F6C23E',
      white: '#FFF8EC',
      seam: '#EAE0D0',
      valve: '#F2E7D5',
      ring: '#C79F6B',
      brass: '#D4A24C',
      led: '#FF9E2C'
    },
    tropical_sunset: {
      panelA: '#FF5E5B',
      panelB: '#FF9F1C',
      panelC: '#2EC4B6',
      white: '#FFF6E8',
      seam: '#EBDCD0',
      valve: '#F5E6D8',
      ring: '#B88954',
      brass: '#E2B44F',
      led: '#FF3B6B'
    },
    ocean_pastel: {
      panelA: '#2BB3C0',
      panelB: '#5B8DEF',
      panelC: '#FF85A1',
      white: '#F4FAFF',
      seam: '#DCE8F2',
      valve: '#E6F0F8',
      ring: '#C2A882',
      brass: '#C8B07A',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_retro;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBall = ballDiameter * 0.5 * S;
  const rRingMid = rBall * 0.46;
  const rRingTube = Math.max(0.036 * S, rBall * 0.145);
  const ballCenterY = hasDisplayRing ? rBall + rRingTube * 0.42 : rBall;
  const thetaCap = 0.36;
  const rCap = rBall * Math.sin(thetaCap) * 1.08;
  const panelThick = Math.max(0.016 * S, rBall * 0.055);
  const pillowAmp = rBall * 0.032;
  const rSeam = Math.max(0.0065 * S, rBall * 0.022);
  const rValve = Math.max(0.024 * S, rBall * 0.085);
  const L = strictLayout({
    S, rBall, rRingMid, rRingTube, ballCenterY, thetaCap, rCap,
    panelThick, pillowAmp, rSeam, rValve, panelCount, hasDisplayRing
  });

  const matPanelA = makeMat('mat_ball_panel_a', 'primary_surface', {
    color: pal.panelA, roughness: 0.22, metalness: 0.04,
    clearcoat: 0.48, clearcoatRoughness: 0.15, surfaceFinish: 'glossy',
    aoMode: 'warm', aoAxis: 'y'
  });
  const matPanelB = makeMat('mat_ball_panel_b', 'cloth_accent', {
    color: pal.panelB, roughness: 0.24, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.16, surfaceFinish: 'glossy',
    aoMode: 'warm', aoAxis: 'y'
  });
  const matPanelC = makeMat('mat_ball_panel_c', 'organic_skin', {
    color: pal.panelC, roughness: 0.24, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.16, surfaceFinish: 'glossy',
    aoMode: 'warm', aoAxis: 'y'
  });
  const matWhite = makeMat('mat_ball_white', 'secondary_trim', {
    color: pal.white, roughness: 0.26, metalness: 0.03,
    clearcoat: 0.38, clearcoatRoughness: 0.18, surfaceFinish: 'glossy',
    aoMode: 'warm', aoAxis: 'y'
  });
  const matSeam = makeMat('mat_ball_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.54, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matValve = makeMat('mat_ball_valve', 'secondary_trim', {
    color: pal.valve, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.42
  });
  const matRing = makeMat('mat_display_ring', 'wood_natural', {
    color: pal.ring, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLed = makeMat('mat_ball_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matEmblemDecal = makeCanvasDecal('mat_beach_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9F1C';
    for (let r = 0; r < 12; r++) {
      const a = (r / 12) * Math.PI * 2;
      ctx2d.save();
      ctx2d.translate(cx, cy - rad * 0.12);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.moveTo(-6, -rad * 0.28);
      ctx2d.lineTo(0, -rad * 0.48);
      ctx2d.lineTo(6, -rad * 0.28);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }
    ctx2d.fillStyle = '#F6C23E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - rad * 0.12, rad * 0.26, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#2BB3C0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 13, 0.14 * Math.PI, 0.86 * Math.PI);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF8EC';
    ctx2d.lineWidth = 8;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    for (let x = cx - rad * 0.62; x <= cx + rad * 0.62; x += 6) {
      const t = (x - cx) / (rad * 0.62);
      const y = cy + rad * 0.24 + Math.sin(t * Math.PI * 2.5) * 9;
      if (x === cx - rad * 0.62) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.04, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_retro;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ball_panel_a) matByName.mat_ball_panel_a.color.set(p.panelA);
    if (matByName.mat_ball_panel_b) matByName.mat_ball_panel_b.color.set(p.panelB);
    if (matByName.mat_ball_panel_c) matByName.mat_ball_panel_c.color.set(p.panelC);
    if (matByName.mat_ball_white) matByName.mat_ball_white.color.set(p.white);
    if (matByName.mat_ball_seam) matByName.mat_ball_seam.color.set(p.seam);
    if (matByName.mat_ball_valve) matByName.mat_ball_valve.color.set(p.valve);
    if (matByName.mat_display_ring) matByName.mat_display_ring.color.set(p.ring);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_ball_led) {
      matByName.mat_ball_led.color.set(gHex);
      setDayEmissive(matByName.mat_ball_led, gHex, 0.16);
      setNightEmissive(matByName.mat_ball_led, gHex, 1.35);
    }
  });

  const ballGroup = markNamedPart(makeGroup('beach_ball_body'));
  ballGroup.position.set(0, L.ballCenterY, 0);
  animGroup.add(ballGroup);

  const corePts = [];
  const coreSteps = lodSeg(10, 6);
  const rCore = L.rBall * 0.945;
  for (let i = 0; i <= coreSteps; i++) {
    const th = Math.PI - (i / coreSteps) * Math.PI;
    const x = i === 0 || i === coreSteps ? 0 : Math.sin(th) * rCore;
    corePts.push([x, Math.cos(th) * rCore]);
  }
  const coreGeo = makeLatheProfile(corePts, lodSeg(18, 12));
  const coreMesh = markNamedPart(makeMesh('ball_inner_core', coreGeo, matSeam));
  ballGroup.add(coreMesh);
  coreGeo.dispose();

  const dPhi = (Math.PI * 2) / L.panelCount;
  const halfDPhi = dPhi * 0.5;
  const goreSegV = lodSeg(12, 8);
  const gorePath = [];
  const goreStations = [];
  const arcSamples = 5;

  for (let s = 0; s <= goreSegV; s++) {
    const t = s / goreSegV;
    const th = L.thetaCap * 0.90 + t * (Math.PI - L.thetaCap * 1.80);
    const sinTh = Math.sin(th);
    const cosTh = Math.cos(th);
    const rLat = L.rBall * sinTh;
    gorePath.push([0, L.rBall * cosTh, rLat]);

    const prof = [];
    for (let k = 0; k <= arcSamples; k++) {
      const f = (k / arcSamples) * 2 - 1;
      const alpha = f * halfDPhi * 0.985;
      const u = rLat * Math.sin(alpha);
      const pillow = L.pillowAmp * sinTh * Math.cos(f * Math.PI * 0.5);
      const vOuter = rLat * (Math.cos(alpha) - 1) * sinTh + pillow;
      prof.push([u, vOuter]);
    }
    for (let k = arcSamples; k >= 0; k--) {
      const f = (k / arcSamples) * 2 - 1;
      const alpha = f * halfDPhi * 0.985;
      const u = rLat * Math.sin(alpha);
      const vInner = rLat * (Math.cos(alpha) - 1) * sinTh - L.panelThick;
      prof.push([u, vInner]);
    }
    goreStations.push({ t, profile: prof, scaleX: 1, scaleY: 1 });
  }

  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: goreSegV,
    normalHint: [1, 0, 0],
    smoothCapNormals: true
  });

  const colorMats = [matPanelA, matPanelB, matPanelC];
  let frontPanelMesh = null;
  for (let i = 0; i < L.panelCount; i++) {
    const panelMat = i % 2 === 0 ? colorMats[(i / 2) % colorMats.length] : matWhite;
    const panel = makeMesh(`ball_panel_${i}`, goreGeo, panelMat);
    panel.rotation.y = i * dPhi;
    ballGroup.add(panel);
    if (i === 0) frontPanelMesh = markNamedPart(panel);
  }
  goreGeo.dispose();

  const seamPts = [];
  const seamSteps = lodSeg(14, 10);
  for (let s = 0; s <= seamSteps; s++) {
    const t = s / seamSteps;
    const th = L.thetaCap * 0.94 + t * (Math.PI - L.thetaCap * 1.88);
    const rRib = L.rBall * 0.996;
    seamPts.push([0, rRib * Math.cos(th), rRib * Math.sin(th)]);
  }
  const seamGeo = makeTaperedTube(seamPts, L.rSeam, lodSeg(14, 8), 6, {
    profile: 'd_trim',
    aspect: 0.72,
    normalHint: [1, 0, 0],
    capEnds: true
  });
  for (let i = 0; i < L.panelCount; i++) {
    const seam = makeMesh(`ball_seam_${i}`, seamGeo, matSeam);
    seam.rotation.y = (i + 0.5) * dPhi;
    ballGroup.add(seam);
  }
  seamGeo.dispose();

  const capDomePts = [];
  const capSteps = 7;
  for (let i = 0; i <= capSteps; i++) {
    const th = (i / capSteps) * (L.thetaCap * 1.06);
    const rSurf = L.rBall + 0.006 * S;
    const x = i === 0 ? 0 : rSurf * Math.sin(th);
    capDomePts.push([x, rSurf * Math.cos(th)]);
  }
  capDomePts.push([L.rCap * 0.96, L.rBall * Math.cos(L.thetaCap * 1.06) - 0.014 * S]);
  capDomePts.push([0, L.rBall * Math.cos(L.thetaCap * 1.06) - 0.014 * S]);

  const polarCapGeo = makeLatheProfile(capDomePts, lodSeg(20, 14));
  const topCap = markNamedPart(makeMesh('polar_cap_top', polarCapGeo, matWhite));
  ballGroup.add(topCap);

  const botCap = markNamedPart(makeMesh('polar_cap_bottom', polarCapGeo, matWhite));
  botCap.rotation.x = Math.PI;
  ballGroup.add(botCap);
  polarCapGeo.dispose();

  const weldRingY = L.rBall * Math.cos(L.thetaCap * 1.04);
  const weldRingGeo = new THREE.TorusGeometry(L.rCap * 0.96, L.rSeam * 1.12, 8, lodSeg(22, 14));
  weldRingGeo.rotateX(Math.PI * 0.5);

  const topWeld = makeMesh('polar_weld_top', weldRingGeo, matSeam);
  topWeld.position.y = weldRingY;
  ballGroup.add(topWeld);

  const botWeld = makeMesh('polar_weld_bottom', weldRingGeo, matSeam);
  botWeld.position.y = -weldRingY;
  ballGroup.add(botWeld);
  weldRingGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rCap * 0.72, 0.0055 * S, 8, lodSeg(20, 12));
  ledRingGeo.rotateX(Math.PI * 0.5);
  const ledRing = markNamedPart(makeMesh('polar_led_ring', ledRingGeo, matLed, false));
  ledRing.position.y = L.rBall * Math.cos(L.thetaCap * 0.74) + 0.006 * S;
  ballGroup.add(ledRing);
  ledRingGeo.dispose();

  const valveAz = 0.54;
  const valveTh = 0.56;
  const valveNorm = new THREE.Vector3(
    Math.sin(valveTh) * Math.sin(valveAz),
    Math.cos(valveTh),
    Math.sin(valveTh) * Math.cos(valveAz)
  ).normalize();
  const valveGroup = markNamedPart(makeGroup('air_valve_assembly'));
  valveGroup.position.copy(valveNorm).multiplyScalar(L.rBall - 0.006 * S);
  valveGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), valveNorm);
  ballGroup.add(valveGroup);

  const vFlangeGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rValve * 1.48, -0.004 * S],
    [L.rValve * 1.42, 0.006 * S],
    [L.rValve * 0.95, 0.011 * S],
    [0, 0.011 * S]
  ], 16);
  valveGroup.add(makeMesh('valve_base_flange', vFlangeGeo, matSeam));
  vFlangeGeo.dispose();

  const vCollarGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rValve * 0.78, 0.004 * S],
    [L.rValve * 0.72, 0.028 * S],
    [L.rValve * 0.82, 0.032 * S],
    [L.rValve * 0.60, 0.035 * S],
    [0, 0.035 * S]
  ], 14);
  valveGroup.add(makeMesh('valve_collar', vCollarGeo, matValve));
  vCollarGeo.dispose();

  const vBrassGeo = new THREE.TorusGeometry(L.rValve * 0.78, 0.0045 * S, 8, 16);
  vBrassGeo.rotateX(Math.PI * 0.5);
  const vBrass = makeMesh('valve_brass_ring', vBrassGeo, matBrass);
  vBrass.position.y = 0.016 * S;
  valveGroup.add(vBrass);
  vBrassGeo.dispose();

  const vPlugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rValve * 1.15, 0.014 * S, L.rValve * 1.65, 0.004 * S, 1, 2.4));
  const vPlug = makeMesh('valve_plug_cap', vPlugGeo, matValve);
  vPlug.position.set(0, 0.038 * S, L.rValve * 0.18);
  valveGroup.add(vPlug);
  vPlugGeo.dispose();

  if (frontPanelMesh) {
    const decalSize = Math.min(L.rBall * 0.54, L.rBall * dPhi * 0.62);
    mountSurfaceDecal('beach_emblem_decal', frontPanelMesh, matEmblemDecal, [decalSize, decalSize], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      conformSegX: 6,
      conformSegY: 6,
      parent: ballGroup
    });
  }

  let ringMesh = null;
  if (L.hasDisplayRing) {
    const ringProfile = [];
    const rSteps = 12;
    for (let i = 0; i <= rSteps; i++) {
      const a = (i / rSteps) * Math.PI * 2;
      const rx = L.rRingMid + Math.cos(a) * L.rRingTube;
      const ry = Math.max(0, L.rRingTube * 0.92 + Math.sin(a) * L.rRingTube * 0.88);
      ringProfile.push([rx, ry]);
    }
    const ringGeo = makeLatheProfile(ringProfile, lodSeg(24, 16));
    ringMesh = markNamedPart(makeMesh('beach_display_ring', ringGeo, matRing));
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const wrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.rRingTube * 1.92, L.rRingTube * 2.18, 0.010 * S, 1, 2.5));
    const gromGeo = new THREE.TorusGeometry(0.015 * S, 0.0045 * S, 6, 12);
    for (let w = 0; w < 4; w++) {
      const ang = (w + 0.5) * (Math.PI * 0.5);
      const wx = Math.sin(ang) * L.rRingMid;
      const wz = Math.cos(ang) * L.rRingMid;

      const wrap = makeMesh(`ring_rope_wrap_${w}`, wrapGeo, matSeam);
      wrap.position.set(wx, L.rRingTube * 0.94, wz);
      wrap.rotation.y = ang;
      animGroup.add(wrap);

      const gx = Math.sin(ang) * (L.rRingMid + L.rRingTube * 1.04);
      const gz = Math.cos(ang) * (L.rRingMid + L.rRingTube * 1.04);
      const grom = makeMesh(`ring_brass_grommet_${w}`, gromGeo, matBrass);
      grom.position.set(gx, L.rRingTube * 0.94, gz);
      grom.rotation.y = ang;
      animGroup.add(grom);
    }
    wrapGeo.dispose();
    gromGeo.dispose();

    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.6));
    const tag = markNamedPart(makeMesh('ring_woven_tag', tagGeo, matBrass));
    tag.position.set(0, L.rRingTube * 0.94, L.rRingMid + L.rRingTube * 1.02);
    animGroup.add(tag);
    tagGeo.dispose();
  }

  addSocket('top_stack', ballGroup, [0, L.rBall + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_anchor', ballGroup, [0, L.rBall * 0.45, L.rBall * 0.90], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_trail', 'vfx_status']
  });

  addAutoCollider(ballGroup, {
    name: 'col_beach_ball',
    type: 'sphere',
    parentNode: ballGroup,
    layer: 'prop'
  });
  if (ringMesh) {
    addAutoCollider(ringMesh, {
      name: 'col_display_ring',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}