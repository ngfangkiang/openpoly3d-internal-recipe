// Asset: laboratory_deep_freezer | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ultra-low temperature (-80C) clinical lab deep freezer with hollow cryo chamber, hinged insulated door & optional LN2 manifold.

export const meta = {
  id: 'laboratory_deep_freezer',
  name: 'Laboratory Deep Freezer',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_container', 'storage_cabinet', 'clinical_equipment', 'customizable_colorway'],
  sceneTags: ['laboratory', 'freezer', 'cryo', 'medical', 'hospital', 'clinic', 'science', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck center for lab binders, cryo timers, or specimen boxes',
    interior_socket: 'Center cryo chamber shelf for hero specimen canisters or frost VFX',
    slot_1: 'Upper stainless shelf slot for sample trays or medical vials',
    slot_2: 'Lower stainless shelf slot for cryo storage boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'bio_slate', 'cryo_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    },
    shelfTiers: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasCryoManifold: {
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
      label: 'Clinical -80C Freezer',
      values: { colorway: 'clinical_white', accentColor: '', scale: 1.0, shelfTiers: 4, hasCryoManifold: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Clinic Unit',
      values: { colorway: 'clinical_white', accentColor: '', scale: 0.85, shelfTiers: 3, hasCryoManifold: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Biobank Open Vault',
      values: { colorway: 'cryo_cobalt', accentColor: '', scale: 1.15, shelfTiers: 5, hasCryoManifold: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Cryo Lab',
      values: { colorway: 'bio_slate', accentColor: '#00E5FF', scale: 1.0, shelfTiers: 5, hasCryoManifold: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Standalone Bio-Slate',
      values: { colorway: 'bio_slate', accentColor: '#FF9E2C', scale: 1.05, shelfTiers: 4, hasCryoManifold: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'lab_centrifuge_bench',
    'cryo_sample_rack_box',
    'clinical_biosafety_cabinet',
    'medical_utility_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'bio_slate', 'cryo_cobalt'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const S = clamp(options.scale, 0.85, 1.15, 1.0);
  const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
  const hasCryoManifold = options.hasCryoManifold !== undefined ? Boolean(options.hasCryoManifold) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: S, shelfTiers, hasCryoManifold, openAmount, nightMode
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
    clinical_white: { body: '#EBF0F5', trim: '#2E6FA8', steel: '#BCC7D3', dark: '#343C46', rubber: '#262B32', boxA: '#2F6FD6', boxB: '#3B8C5A', glow: '#00E5FF' },
    bio_slate:      { body: '#495361', trim: '#2A313C', steel: '#B4C0CC', dark: '#232830', rubber: '#1C2026', boxA: '#D4A24C', boxB: '#C93B4B', glow: '#38F29C' },
    cryo_cobalt:    { body: '#2F5E94', trim: '#1F3A5C', steel: '#C4D0DC', dark: '#242D38', rubber: '#1E232B', boxA: '#EEF5FB', boxB: '#FF9E2C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const casterH = 0.082 * S;
  const plinthH = 0.24 * S;
  const cabW = 0.94 * S;
  const cabH = 1.32 * S;
  const cabD = 0.82 * S;
  const headerH = 0.24 * S;
  const wallThick = 0.085 * S;
  const doorThick = 0.095 * S;
  const cabBotY = casterH + plinthH;
  const cabTopY = cabBotY + cabH;
  const totalTopY = cabTopY + headerH;
  const innerW = cabW - wallThick * 2;
  const innerH = cabH - wallThick * 2;
  const innerD = cabD - wallThick * 1.15;
  const rCaster = 0.036 * S;
  const rFan = 0.115 * S;
  const rGauge = 0.044 * S;
  const rBeacon = 0.034 * S;

  const L = strictLayout({
    S, shelfTiers, casterH, plinthH, cabW, cabH, cabD, headerH,
    wallThick, doorThick, cabBotY, cabTopY, totalTopY,
    innerW, innerH, innerD, rCaster, rFan, rGauge, rBeacon
  });

  const smoothBody = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_freezer_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.06, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_freezer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.08
  });
  const matSteel = makeMat('mat_freezer_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_freezer_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.48, metalness: 0.44, hdrMetalness: 0.78
  });
  const matRubber = makeMat('mat_freezer_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBoxA = makeMat('mat_freezer_box_a', 'cloth_accent', {
    color: pal.boxA, roughness: 0.64, metalness: 0.02
  });
  const matBoxB = makeMat('mat_freezer_box_b', 'cloth_accent', {
    color: pal.boxB, roughness: 0.68, metalness: 0.02
  });
  const matGlass = makeMat('mat_freezer_glass', 'glass_clear', {
    color: '#A8E0F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_freezer_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedOk = makeMat('mat_freezer_led_ok', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.05,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.30,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.30,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });
  const matLedWarn = makeMat('mat_freezer_led_warn', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.14, metalness: 0.05,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_freezer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('-80.4 C', 26, 114, 340);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CASCADE OK  |  LOCKED', 28, 162, 340);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 212);
    ctx2d.lineTo(110, 210);
    ctx2d.lineTo(190, 216);
    ctx2d.lineTo(280, 208);
    ctx2d.lineTo(370, 212);
    ctx2d.lineTo(476, 210);
    ctx2d.stroke();
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('SET -80C', w - 24, 56, 130);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('LN2 STBY', w - 24, 96, 130);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.04, transparent: false,
    emissive: '#8CEEFF', emissiveIntensity: nightMode ? 1.10 : 0.35,
    dayEmissive: '#8CEEFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#8CEEFF', nightEmissiveIntensity: 1.10
  });

  const matHazardDecal = makeCanvasDecal('mat_freezer_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FBFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1C4E80';
    ctx2d.fillRect(0, 0, w, 68);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ULTRA-LOW FREEZER', w * 0.5, 46, w - 36);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(88, 96);
    ctx2d.lineTo(148, 212);
    ctx2d.lineTo(28, 212);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('!', 88, 198, 44);
    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 48px monospace';
    ctx2d.fillText('-80 C CRYO', 176, 152, 310);
    ctx2d.fillStyle = '#3A4654';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('WEAR CRYO GLOVES', 176, 200, 310);
    ctx2d.strokeStyle = '#1C4E80';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.04 });

  const matGaugeDecal = makeCanvasDecal('mat_freezer_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#F6F9FC';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B333E';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 0.75, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, Math.PI * 1.65, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1D232A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.42, cy - rad * 0.48);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1D232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.52, 80);
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.05, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_freezer_body) matByName.mat_freezer_body.color.set(p.body);
    if (matByName.mat_freezer_trim) matByName.mat_freezer_trim.color.set(p.trim);
    if (matByName.mat_freezer_steel) matByName.mat_freezer_steel.color.set(p.steel);
    if (matByName.mat_freezer_dark) matByName.mat_freezer_dark.color.set(p.dark);
    if (matByName.mat_freezer_box_a) matByName.mat_freezer_box_a.color.set(p.boxA);
    if (matByName.mat_freezer_box_b) matByName.mat_freezer_box_b.color.set(p.boxB);
    if (matByName.mat_freezer_glow) {
      matByName.mat_freezer_glow.color.set(g);
      setDayEmissive(matByName.mat_freezer_glow, g, 0.28);
      setNightEmissive(matByName.mat_freezer_glow, g, 1.55);
    }
    if (matByName.mat_freezer_led_ok) {
      setDayEmissive(matByName.mat_freezer_led_ok, '#3FB950', 0.30);
      setNightEmissive(matByName.mat_freezer_led_ok, '#3FB950', 1.25);
    }
    if (matByName.mat_freezer_led_warn) {
      setDayEmissive(matByName.mat_freezer_led_warn, '#FF9E2C', 0.18);
      setNightEmissive(matByName.mat_freezer_led_warn, '#FF9E2C', 1.15);
    }
    if (matByName.mat_freezer_screen_decal) {
      setDayEmissive(matByName.mat_freezer_screen_decal, '#8CEEFF', 0.35);
      setNightEmissive(matByName.mat_freezer_screen_decal, '#8CEEFF', 1.10);
    }
  });

  const wheelGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rCaster * 0.92, -0.022 * S], [L.rCaster, -0.014 * S],
    [L.rCaster, 0.014 * S], [L.rCaster * 0.92, 0.022 * S], [0, 0.022 * S]
  ], 14);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.052 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cabW * 0.5 - 0.11 * S);
      const cz = sz * (L.cabD * 0.5 - 0.11 * S);
      const wheel = makeMesh(`freezer_caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`freezer_caster_fork_${tag}`, forkGeo, matSteel);
      fork.position.set(cx, L.casterH - 0.016 * S, cz);
      animGroup.add(wheel, fork);
      if (sz > 0) {
        const brake = makeMesh(`freezer_caster_brake_${tag}`, brakeGeo, matTrim);
        brake.position.set(cx, L.rCaster + 0.022 * S, cz + 0.032 * S);
        animGroup.add(brake);
      }
    }
  }
  wheelGeo.dispose(); forkGeo.dispose(); brakeGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.012 * S, L.plinthH, L.cabD - 0.012 * S, 0.016 * S, 2, smoothBody));
  const plinthMesh = markNamedPart(makeMesh('freezer_base_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const intakeRecess = markNamedPart(makeMesh(
    'freezer_intake_grille',
    makeRecessedPanel(L.cabW * 0.78, L.plinthH * 0.66, 0.032 * S, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' }),
    matTrim
  ));
  intakeRecess.position.set(0, L.casterH + L.plinthH * 0.5, L.cabD * 0.5 - 0.014 * S);
  animGroup.add(intakeRecess);

  const slatGeo = makeRoundedBox(L.cabW * 0.70, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const sy = L.casterH + L.plinthH * 0.28 + i * (L.plinthH * 0.145);
    const slat = makeMesh(`freezer_intake_slat_${i + 1}`, slatGeo, matSteel);
    slat.position.set(0, sy, L.cabD * 0.5 + 0.002 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallThick, L.innerD, 0.022 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('freezer_cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.016 * S, 0.018 * S, L.innerD - 0.04 * S, 0.005 * S, 1, 2.8));
  const cryoBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.22 * S, 0.010 * S, 2, 2.4));
  const cryoLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.188 * S, 0.018 * S, 0.228 * S, 0.006 * S, 1, 2.6));
  const innerDoorGeo = makeRoundedBox(L.innerW - 0.024 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.8);

  const tierStep = L.innerH / L.shelfTiers;
  const chamberBotY = L.cabBotY + L.wallThick;
  const shelfZ = L.cabD * 0.5 - L.innerD * 0.5 - 0.012 * S;

  for (let t = 0; t < L.shelfTiers; t++) {
    const shelfY = chamberBotY + t * tierStep;
    if (t > 0) {
      const shelf = markNamedPart(makeMesh(`freezer_shelf_${t}`, shelfGeo, matSteel));
      shelf.position.set(0, shelfY, shelfZ);
      animGroup.add(shelf);
    }
    const lip = makeMesh(`freezer_shelf_lip_${t + 1}`, innerDoorGeo, matTrim);
    lip.position.set(0, shelfY + 0.016 * S, L.cabD * 0.5 - 0.036 * S);
    animGroup.add(lip);

    const boxCount = (t % 2 === 0) ? 3 : 2;
    for (let b = 0; b < boxCount; b++) {
      const bx = (b - (boxCount - 1) * 0.5) * (0.22 * S);
      const bMat = ((t + b) % 2 === 0) ? matBoxA : matBoxB;
      const box = makeMesh(`freezer_cryo_box_${t + 1}_${b + 1}`, cryoBoxGeo, bMat);
      box.position.set(bx, shelfY + 0.064 * S, shelfZ + 0.03 * S);
      const bLid = makeMesh(`freezer_cryo_lid_${t + 1}_${b + 1}`, cryoLidGeo, matSteel);
      bLid.position.set(bx, shelfY + 0.122 * S, shelfZ + 0.03 * S);
      animGroup.add(box, bLid);
    }
  }
  shelfGeo.dispose(); cryoBoxGeo.dispose(); cryoLidGeo.dispose(); innerDoorGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.008 * S, L.headerH, L.cabD + 0.008 * S, 0.022 * S, 2, smoothBody));
  const headerMesh = markNamedPart(makeMesh('freezer_header_crown', headerGeo, matBody));
  headerMesh.position.set(0, L.cabTopY + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.05 * S, L.headerH * 0.78, 0.028 * S, 0.012 * S, 2, 2.5));
  const fasciaMesh = markNamedPart(makeMesh('freezer_control_fascia', fasciaGeo, matTrim));
  fasciaMesh.position.set(0, L.cabTopY + L.headerH * 0.5, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const screenBezel = markNamedPart(makeMesh(
    'freezer_screen_bezel',
    makeRecessedPanel(0.38 * S, 0.145 * S, 0.022 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
    matDark
  ));
  screenBezel.position.set(-0.14 * S, L.cabTopY + L.headerH * 0.5, L.cabD * 0.5 + 0.020 * S);
  animGroup.add(screenBezel);

  mountSurfaceDecal('freezer_oled_screen', screenBezel, matScreenDecal, [0.33 * S, 0.112 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const screenGlass = makeMesh('freezer_screen_glass', makeRoundedBox(0.352 * S, 0.122 * S, 0.006 * S, 0.002 * S, 1, 2.8), matGlass, false);
  screenGlass.position.set(-0.14 * S, L.cabTopY + L.headerH * 0.5, L.cabD * 0.5 + 0.032 * S);
  animGroup.add(screenGlass);

  const ledGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const ledMats = [matLedOk, matGlow, matLedWarn];
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`freezer_status_led_${i + 1}`, ledGeo, ledMats[i], false);
    led.position.set(0.14 * S + i * 0.044 * S, L.cabTopY + L.headerH * 0.64, L.cabD * 0.5 + 0.022 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const btn = makeMesh(`freezer_keypad_btn_${i + 1}`, btnGeo, matSteel);
    btn.position.set(0.14 * S + i * 0.046 * S, L.cabTopY + L.headerH * 0.36, L.cabD * 0.5 + 0.022 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const accentStrip = makeMesh('freezer_header_glow_strip', makeRoundedBox(L.cabW - 0.10 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.6), matGlow, false);
  accentStrip.position.set(0, L.cabTopY + 0.016 * S, L.cabD * 0.5 + 0.014 * S);
  animGroup.add(accentStrip);

  const topExhaust = markNamedPart(makeMesh(
    'freezer_top_exhaust_vent',
    makeRecessedPanel(L.cabW * 0.62, 0.028 * S, L.cabD * 0.42, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' }),
    matDark
  ));
  topExhaust.position.set(0, L.totalTopY + 0.008 * S, -L.cabD * 0.12);
  animGroup.add(topExhaust);

  const rearPanel = markNamedPart(makeMesh(
    'freezer_rear_service_bay',
    makeRecessedPanel(L.cabW * 0.80, L.cabH * 0.72, 0.036 * S, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }),
    matDark
  ));
  rearPanel.position.set(0, L.cabBotY + L.cabH * 0.48, -L.cabD * 0.5 + 0.006 * S);
  animGroup.add(rearPanel);

  const fanRingGeo = new THREE.TorusGeometry(L.rFan, 0.012 * S, 8, 18);
  const fanHubGeo = makeLatheProfile([[0, -0.014 * S], [0.032 * S, -0.014 * S], [0.032 * S, 0.014 * S], [0, 0.014 * S]], 10);
  fanHubGeo.rotateX(Math.PI * 0.5);
  for (const [fIdx, fx] of [[1, -0.18 * S], [2, 0.18 * S]]) {
    const fy = L.cabBotY + 0.24 * S;
    const fz = -L.cabD * 0.5 - 0.014 * S;
    const fRing = makeMesh(`freezer_rear_fan_ring_${fIdx}`, fanRingGeo, matSteel);
    fRing.position.set(fx, fy, fz);
    const fHub = makeMesh(`freezer_rear_fan_hub_${fIdx}`, fanHubGeo, matTrim);
    fHub.position.set(fx, fy, fz);
    animGroup.add(fRing, fHub);
  }
  fanRingGeo.dispose(); fanHubGeo.dispose();

  const pipeGeo = makeTaperedTube([
    [-L.cabW * 0.26, L.cabBotY + 0.18 * S, -L.cabD * 0.5 - 0.018 * S],
    [-L.cabW * 0.26, L.cabBotY + 0.76 * S, -L.cabD * 0.5 - 0.024 * S],
    [-L.cabW * 0.10, L.cabBotY + 0.92 * S, -L.cabD * 0.5 - 0.024 * S],
    [-L.cabW * 0.10, L.cabTopY - 0.08 * S, -L.cabD * 0.5 - 0.018 * S]
  ], 0.014 * S, 16, 8);
  animGroup.add(makeMesh('freezer_rear_cryo_pipe', pipeGeo, matSteel));
  pipeGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.065 * S, 0.055 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const by of [L.cabBotY + 0.12 * S, L.cabTopY - 0.12 * S]) {
      const bmp = makeMesh(`freezer_rear_bumper_${sx > 0 ? 'l' : 'r'}_${by > L.cabBotY + 0.5 * S ? 'top' : 'bot'}`, bumperGeo, matRubber);
      bmp.position.set(sx * (L.cabW * 0.5 - 0.08 * S), by, -L.cabD * 0.5 - 0.022 * S);
      animGroup.add(bmp);
    }
  }
  bumperGeo.dispose();

  if (hasCryoManifold) {
    const mx = L.cabW * 0.5 + 0.052 * S;
    const manifoldBox = markNamedPart(makeMesh(
      'freezer_ln2_manifold',
      bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.28 * S, 0.16 * S, 0.014 * S, 2, 2.5)),
      matDark
    ));
    manifoldBox.position.set(mx, L.cabBotY + L.cabH * 0.62, -0.06 * S);
    animGroup.add(manifoldBox);

    const gaugeBodyGeo = makeLatheProfile([
      [0, 0], [L.rGauge, 0], [L.rGauge, 0.026 * S], [L.rGauge * 0.92, 0.032 * S], [0, 0.032 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('freezer_ln2_gauge', gaugeBodyGeo, matSteel));
    gaugeBody.position.set(mx, L.cabBotY + L.cabH * 0.68, 0.018 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    mountSurfaceDecal('freezer_ln2_gauge_face', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0035 * S,
      parent: animGroup
    });

    const flexLineGeo = makeTaperedTube([
      [mx, L.cabBotY + L.cabH * 0.48, -0.06 * S],
      [mx + 0.035 * S, L.cabBotY + L.cabH * 0.28, -0.14 * S],
      [mx - 0.018 * S, L.cabBotY + L.cabH * 0.14, -0.22 * S],
      [L.cabW * 0.5 - 0.015 * S, L.cabBotY + L.cabH * 0.12, -0.22 * S]
    ], 0.013 * S, 18, 8);
    animGroup.add(makeMesh('freezer_ln2_transfer_line', flexLineGeo, matSteel));
    flexLineGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.028 * S], [0, 0.028 * S]
    ], 14);
    const beaconBase = makeMesh('freezer_beacon_base', beaconBaseGeo, matDark);
    beaconBase.position.set(L.cabW * 0.34, L.totalTopY, L.cabD * 0.24);
    const beaconCore = markNamedPart(makeMesh('freezer_beacon_core', new THREE.CylinderGeometry(L.rBeacon * 0.58, L.rBeacon * 0.64, 0.056 * S, 12), matGlow, false));
    beaconCore.position.set(L.cabW * 0.34, L.totalTopY + 0.052 * S, L.cabD * 0.24);
    const beaconDome = makeMesh('freezer_beacon_dome', new THREE.SphereGeometry(L.rBeacon * 0.96, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), matGlass, false);
    beaconDome.position.set(L.cabW * 0.34, L.totalTopY + 0.054 * S, L.cabD * 0.24);
    animGroup.add(beaconBase, beaconCore, beaconDome);
    beaconBaseGeo.dispose();
  }

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.cabW * 0.5, L.cabBotY + L.cabH * 0.5, L.cabD * 0.5], {
    role: 'freezer_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.008 * S, L.cabH - 0.012 * S, L.doorThick, 0.020 * S, 2, smoothBody));
  const doorPanel = markNamedPart(makeMesh('freezer_door_panel', doorPanelGeo, matBody));
  doorPanel.position.set(L.cabW * 0.5, 0, L.doorThick * 0.5 + 0.006 * S);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const gasketGeo = makeRecessedPanel(L.cabW - 0.056 * S, L.cabH - 0.064 * S, 0.016 * S, 0.026 * S, 0.012 * S, 0.003 * S, { upAxis: '-z' });
  const gasketMesh = makeMesh('freezer_door_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(L.cabW * 0.5, 0, 0.004 * S);
  doorOffset.add(gasketMesh);
  gasketGeo.dispose();

  const doorTrimBar = makeMesh('freezer_door_accent_band', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.06 * S, 0.042 * S, 0.014 * S, 0.005 * S, 1, 2.8)), matTrim);
  doorTrimBar.position.set(L.cabW * 0.5, L.cabH * 0.36, L.doorThick + 0.008 * S);
  doorOffset.add(doorTrimBar);

  mountSurfaceDecal('freezer_hazard_plaque', doorPanel, matHazardDecal, [0.42 * S, 0.21 * S], {
    face: '+z',
    offsetUV: [-0.08 * S, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  const handleX = L.cabW - 0.088 * S;
  const handleZ = L.doorThick + 0.058 * S;
  const handleBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, -0.18 * S], [0.022 * S, -0.16 * S], [0.026 * S, 0.16 * S], [-0.018 * S, 0.18 * S]
  ], 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const handleBar = markNamedPart(makeMesh('freezer_cam_handle', handleBarGeo, matSteel));
  handleBar.position.set(handleX, 0.04 * S, handleZ);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  const gripPad = makeMesh('freezer_handle_grip', makeRoundedBox(0.032 * S, 0.16 * S, 0.026 * S, 0.008 * S, 1, 2.6), matTrim);
  gripPad.position.set(handleX + 0.006 * S, 0.04 * S, handleZ + 0.008 * S);
  doorOffset.add(gripPad);

  for (const hy of [-0.13 * S, 0.21 * S]) {
    makeStrutBetween(
      `freezer_handle_standoff_${hy > 0 ? 'top' : 'bot'}`,
      [handleX, hy, L.doorThick - 0.006 * S],
      [handleX, hy, handleZ],
      0.015 * S,
      matDark,
      { parent: doorOffset, embed: 0.012 * S }
    );
  }

  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.036 * S], [0.018 * S, -0.036 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  for (const [hIdx, hy] of [[1, -L.cabH * 0.36], [2, 0], [3, L.cabH * 0.36]]) {
    const hBarrel = makeMesh(`freezer_hinge_barrel_${hIdx}`, hingeBarrelGeo, matSteel);
    hBarrel.position.set(-0.006 * S, hy, 0.008 * S);
    doorOffset.add(hBarrel);
  }
  hingeBarrelGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.totalTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, chamberBotY + tierStep * 1.5, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, chamberBotY + tierStep * 2.15, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, chamberBotY + tierStep * 0.15, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_freezer_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_freezer_door',
    type: 'box',
    parentNode: doorOffset,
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