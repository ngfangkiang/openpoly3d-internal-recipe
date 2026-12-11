// Asset: hospital_xray_board | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Rolling diagnostic X-ray illuminator stand with backlit radiograph screen, tilting head, and film drawer.

export const meta = {
  id: 'hospital_xray_board',
  name: 'Hospital X-Ray Board',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'openable_drawer', 'medical_diagnostic', 'illuminated_display'],
  sceneTags: ['hospital', 'clinic', 'xray', 'medical', 'lightbox', 'radiology', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Ergonomic work shelf surface at 0.74m for patient charts, tools, or clipboards',
    interior_socket: 'Inside pull-out film drawer cavity for X-ray envelopes and medical supplies',
    top_stack: 'Top crown of lightbox housing for warning beacons or clip-on diagnostic sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_mint', 'radiology_slate']
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    filmPanels: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasAccessoryTray: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Dual-Panel Viewer',
      values: { colorway: 'clinical_white', boardWidth: 1.04, filmPanels: 2, hasAccessoryTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single-Film Stand',
      values: { colorway: 'surgical_mint', boardWidth: 0.78, filmPanels: 1, hasAccessoryTray: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Triple-Bay Radiology Station',
      values: { colorway: 'radiology_slate', boardWidth: 1.32, filmPanels: 3, hasAccessoryTray: true, openAmount: 0.8, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Night Shift Backlit Viewer',
      values: { colorway: 'radiology_slate', boardWidth: 1.16, filmPanels: 3, hasAccessoryTray: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Mint Ward Viewer',
      values: { colorway: 'surgical_mint', boardWidth: 0.90, filmPanels: 2, hasAccessoryTray: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'hospital_examination_bed',
    'medical_supply_cart',
    'clinic_vital_monitor_stand',
    'hospital_privacy_screen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_mint', 'radiology_slate'], 'clinical_white');
  const boardWidth = clamp(options.boardWidth, 0.78, 1.32, 1.04);
  const filmPanels = clampInt(options.filmPanels, 1, 3, 2);
  const hasAccessoryTray = options.hasAccessoryTray !== undefined ? Boolean(options.hasAccessoryTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, boardWidth, filmPanels, hasAccessoryTray, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white:  { body: '#E8EFF5', trim: '#2E86AB', steel: '#C2CDD8', dark: '#3A434E', screen: '#D8F6FF', led: '#00E5FF', folder: '#D9C8A9' },
    surgical_mint:   { body: '#D4EAE2', trim: '#2A7B6F', steel: '#B8C6CE', dark: '#354248', screen: '#DDFBF2', led: '#3FB950', folder: '#E0D4B8' },
    radiology_slate: { body: '#525C68', trim: '#3A9AD9', steel: '#B2BECB', dark: '#282E36', screen: '#CCEFFF', led: '#00E5FF', folder: '#C9B99B' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;

  const L = strictLayout({
    S,
    boardW: boardWidth * S,
    boardH: 0.62 * S,
    boardD: 0.115 * S,
    bezelW: 0.046 * S,
    recessD: 0.026 * S,
    baseD: 0.56 * S,
    rWheel: 0.036 * S,
    baseBarY: 0.11 * S,
    shelfY: 0.74 * S,
    shelfD: 0.36 * S,
    shelfThick: 0.032 * S,
    drawerW: Math.min(boardWidth * 0.66, 0.62) * S,
    drawerH: 0.11 * S,
    drawerD: 0.30 * S,
    drawerStroke: 0.24 * S,
    trunnionY: 1.32 * S,
    rColumn: 0.024 * S,
    rHub: 0.036 * S,
    rKnob: 0.017 * S,
    columnX: (boardWidth * 0.5 + 0.048) * S,
    filmPanels,
    hasAccessoryTray
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_xray_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.04, weathering: 'none'
  });
  const matTrim = makeMat('mat_xray_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.05
  });
  const matSteel = makeMat('mat_xray_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_xray_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_xray_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFolder = makeMat('mat_xray_folder', 'cloth_accent', {
    color: pal.folder, roughness: 0.84, metalness: 0.02
  });
  const matLed = makeMat('mat_xray_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.55
  });

  const matScreenDecal = makeCanvasDecal('mat_xray_screen_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#EBF9FF');
    grad.addColorStop(0.5, '#D4F2FF');
    grad.addColorStop(1, '#BCE6FA');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(42, 92, 128, 0.18)';
    ctx2d.lineWidth = 1.5;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    const count = L.filmPanels;
    const padX = 18;
    const gapX = 14;
    const filmW = (w - padX * 2 - gapX * (count - 1)) / count;
    const filmH = h - 34;

    for (let i = 0; i < count; i++) {
      const fx = padX + i * (filmW + gapX);
      const fy = 17;
      ctx2d.fillStyle = '#0D1B2A';
      ctx2d.fillRect(fx, fy, filmW, filmH);
      ctx2d.strokeStyle = '#62B6CB';
      ctx2d.lineWidth = 2.5;
      ctx2d.strokeRect(fx + 2, fy + 2, filmW - 4, filmH - 4);

      const cx = fx + filmW * 0.5;
      const cy = fy + filmH * 0.52;
      ctx2d.strokeStyle = 'rgba(218, 245, 255, 0.85)';
      ctx2d.fillStyle = 'rgba(205, 240, 255, 0.22)';

      if (i % 3 === 0) {
        // Stylized chest ribcage radiograph
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, fy + 34);
        ctx2d.lineTo(cx, fy + filmH - 28);
        ctx2d.stroke();

        ctx2d.lineWidth = 4;
        for (let r = 0; r < 6; r++) {
          const ry = fy + 52 + r * 20;
          const rw = filmW * (0.28 + Math.sin((r / 5) * Math.PI) * 0.11);
          ctx2d.beginPath();
          ctx2d.ellipse(cx, ry, rw, 10, 0, Math.PI * 0.12, Math.PI * 0.88);
          ctx2d.stroke();
        }
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - filmW * 0.32, fy + 44);
        ctx2d.quadraticCurveTo(cx, fy + 34, cx + filmW * 0.32, fy + 44);
        ctx2d.stroke();
      } else if (i % 3 === 1) {
        // Stylized skull profile radiograph
        const rHead = Math.min(filmW, filmH) * 0.24;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy - 16, rHead, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.roundRect(cx - rHead * 0.58, cy + rHead * 0.35, rHead * 1.16, rHead * 0.65, 8);
        ctx2d.stroke();
        ctx2d.fillStyle = '#0D1B2A';
        ctx2d.beginPath();
        ctx2d.arc(cx - rHead * 0.34, cy - 12, rHead * 0.22, 0, Math.PI * 2);
        ctx2d.arc(cx + rHead * 0.34, cy - 12, rHead * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
      } else {
        // Stylized hand/wrist radiograph
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.roundRect(cx - 22, cy + 12, 44, 42, 10);
        ctx2d.fill();
        ctx2d.stroke();
        const fingerOffsets = [-22, -11, 0, 11, 22];
        const fingerLens = [42, 62, 70, 60, 46];
        for (let f = 0; f < 5; f++) {
          ctx2d.beginPath();
          ctx2d.moveTo(cx + fingerOffsets[f] * 0.85, cy + 12);
          ctx2d.lineTo(cx + fingerOffsets[f] * 1.15, cy + 12 - fingerLens[f]);
          ctx2d.stroke();
        }
      }

      ctx2d.fillStyle = '#90E0EF';
      ctx2d.font = 'bold 11px monospace';
      ctx2d.fillText(`RX-0${i + 1} // L`, fx + 8, fy + 16, filmW - 16);
      ctx2d.fillText('72 kVp 12 mAs', fx + 8, fy + filmH - 8, filmW - 16);
    }
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.14, metalness: 0.06,
    emissive: '#B8ECFF', emissiveIntensity: nightMode ? 1.15 : 0.38,
    dayEmissive: '#B8ECFF', dayEmissiveIntensity: 0.38,
    nightEmissive: '#D8F6FF', nightEmissiveIntensity: 1.15
  });

  const matRearPlate = makeCanvasDecal('mat_xray_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#90A4B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.fillRect(14, 14, w - 28, 26);
    ctx2d.fillStyle = '#182026';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('MED-LUX X-RAY VIEWER', 22, 33, w - 44);
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.font = '13px monospace';
    ctx2d.fillText('INPUT: 230V ~ 50/60Hz 120W', 20, 66, w - 40);
    ctx2d.fillText('CLASS I MEDICAL ILLUMINATOR', 20, 90, w - 40);
    ctx2d.fillText('LUM: 4500 cd/m2 | ISO-13485', 20, 112, w - 40);
  }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    if (matByName.mat_xray_body) matByName.mat_xray_body.color.set(p.body);
    if (matByName.mat_xray_trim) matByName.mat_xray_trim.color.set(p.trim);
    if (matByName.mat_xray_steel) matByName.mat_xray_steel.color.set(p.steel);
    if (matByName.mat_xray_dark) matByName.mat_xray_dark.color.set(p.dark);
    if (matByName.mat_xray_folder) matByName.mat_xray_folder.color.set(p.folder);
    if (matByName.mat_xray_led) {
      matByName.mat_xray_led.color.set(p.led);
      setDayEmissive(matByName.mat_xray_led, p.led, 0.35);
      setNightEmissive(matByName.mat_xray_led, p.led, 1.55);
    }
    if (matByName.mat_xray_screen_decal) {
      setDayEmissive(matByName.mat_xray_screen_decal, '#B8ECFF', 0.38);
      setNightEmissive(matByName.mat_xray_screen_decal, '#D8F6FF', 1.15);
    }
  });

  // 1. Rolling H-Frame Base & 4 Medical Swivel Casters
  const legBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, L.baseD, 0.012 * S, 2, smooth));
  const wheelGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rWheel * 0.92, -0.014 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.92, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const wheelHubGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rWheel * 0.44, -0.016 * S], [L.rWheel * 0.44, 0.016 * S], [0, 0.016 * S]
  ], 10);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.058 * S, 0.042 * S, 0.008 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.columnX;

    const baseLeg = markNamedPart(makeMesh(`stand_base_leg_${sideTag}`, legBarGeo, matBody));
    baseLeg.position.set(xPos, L.baseBarY, 0);
    animGroup.add(baseLeg);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const cz = sz * (L.baseD * 0.5 - 0.052 * S);

      const wheel = makeMesh(`caster_wheel_${sideTag}_${zTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(xPos, L.rWheel, cz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${sideTag}_${zTag}`, wheelHubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(xPos, L.rWheel, cz);
      animGroup.add(hub);

      const fork = makeMesh(`caster_fork_${sideTag}_${zTag}`, forkGeo, matDark);
      fork.position.set(xPos, L.rWheel + 0.036 * S, cz);
      animGroup.add(fork);

      const bumper = makeMesh(`base_bumper_${sideTag}_${zTag}`, makeRoundedBox(0.062 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.5), matTrim);
      bumper.position.set(xPos, L.baseBarY, sz * (L.baseD * 0.5 + 0.004 * S));
      animGroup.add(bumper);
    }

    // Vertical column + base gusset collar + top trunnion cap
    const colH = L.trunnionY - L.baseBarY + 0.03 * S;
    const colGeo = makeLatheProfile([
      [0, 0], [L.rColumn, 0], [L.rColumn, colH], [0, colH]
    ], 14);
    const column = markNamedPart(makeMesh(`stand_column_${sideTag}`, colGeo, matSteel));
    column.position.set(xPos, L.baseBarY, 0);
    animGroup.add(column);
    colGeo.dispose();

    const baseCollar = makeMesh(`column_collar_${sideTag}`, makeRoundedBox(0.072 * S, 0.064 * S, 0.076 * S, 0.012 * S, 2, smooth), matDark);
    baseCollar.position.set(xPos, L.baseBarY + 0.036 * S, 0);
    animGroup.add(baseCollar);

    const topCap = makeMesh(`column_trunnion_cap_${sideTag}`, makeRoundedBox(0.056 * S, 0.076 * S, 0.068 * S, 0.012 * S, 2, smooth), matDark);
    topCap.position.set(xPos, L.trunnionY, 0);
    animGroup.add(topCap);

    // Ergonomic rear push handle on each column
    makeStrutBetween(`rear_push_handle_${sideTag}`, [xPos, 0.92 * S, -0.012 * S], [xPos, 0.96 * S, -0.11 * S], 0.011 * S, matDark, { parent: animGroup, embed: 0.012 * S });
    const grip = makeMesh(`rear_handle_grip_${sideTag}`, makeRoundedBox(0.032 * S, 0.030 * S, 0.078 * S, 0.010 * S, 1, 2.4), matRubber);
    grip.position.set(xPos, 0.96 * S, -0.115 * S);
    animGroup.add(grip);
  }
  legBarGeo.dispose(); wheelGeo.dispose(); wheelHubGeo.dispose(); forkGeo.dispose();

  // Lower crossbars connecting left & right base legs
  for (const [ci, cz] of [[1, -0.10 * S], [2, 0.10 * S]]) {
    makeStrutBetween(`base_crossbar_${ci}`, [-L.columnX, L.baseBarY, cz], [L.columnX, L.baseBarY, cz], 0.018 * S, matDark, { parent: animGroup, embed: 0.016 * S });
  }
  const lowerTray = markNamedPart(makeMesh('stand_lower_foot_tray', makeRoundedBox(L.columnX * 1.65, 0.022 * S, 0.24 * S, 0.008 * S, 2, smooth), matBody));
  lowerTray.position.set(0, L.baseBarY + 0.022 * S, 0);
  animGroup.add(lowerTray);

  // 2. Ergonomic Work Shelf (Y = 0.74m) & Pull-Out Film Storage Drawer
  const shelfW = L.columnX * 2 - 0.032 * S;
  const shelfMesh = markNamedPart(makeMesh('xray_work_shelf', bakeConvexEdgeHighlight(makeRoundedBox(shelfW, L.shelfThick, L.shelfD, 0.010 * S, 2, smooth)), matBody));
  shelfMesh.position.set(0, L.shelfY - L.shelfThick * 0.5, 0.04 * S);
  animGroup.add(shelfMesh);

  const shelfRail = makeMesh('xray_shelf_front_trim', makeRoundedBox(shelfW - 0.02 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.5), matTrim);
  shelfRail.position.set(0, L.shelfY - L.shelfThick * 0.5, 0.04 * S + L.shelfD * 0.5 + 0.002 * S);
  animGroup.add(shelfRail);

  for (const sx of [-1, 1]) {
    makeStrutBetween(`shelf_brace_${sx > 0 ? 'l' : 'r'}`, [sx * L.columnX, L.shelfY - 0.14 * S, 0], [sx * (L.columnX - 0.08 * S), L.shelfY - 0.025 * S, 0.08 * S], 0.012 * S, matDark, { parent: animGroup, embed: 0.014 * S });
  }

  // Drawer housing shell under the work shelf
  const drawerY = L.shelfY - L.shelfThick - L.drawerH * 0.5 - 0.012 * S;
  const drawerHousing = markNamedPart(makeMesh('drawer_housing', makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.036 * S, L.drawerD + 0.028 * S, 0.018 * S, L.drawerD, 0.008 * S, { upAxis: '+z' }), matBody));
  drawerHousing.position.set(0, drawerY, 0.03 * S);
  animGroup.add(drawerHousing);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_film_pivot', animGroup, [0, drawerY, 0.03 * S + L.drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh('drawer_film_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matDark));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh('drawer_film_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.022 * S, 0.008 * S, 2, smooth)), matBody);
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh('drawer_film_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matSteel);
  drawerPull.position.set(0, 0, 0.026 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Stacked radiograph film envelopes inside the drawer cavity
  const envGeo = makeRoundedBox(L.drawerW * 0.76, 0.012 * S, L.drawerD * 0.72, 0.003 * S, 1, 2.4);
  for (let ei = 0; ei < 3; ei++) {
    const env = makeMesh(`drawer_film_envelope_${ei + 1}`, envGeo, ei === 2 ? matTrim : matFolder);
    env.position.set((ei - 1) * 0.012 * S, -L.drawerH * 0.24 + ei * 0.015 * S, -L.drawerD * 0.52);
    env.rotation.y = (ei - 1) * 0.04;
    drawerOff.add(env);
  }
  envGeo.dispose();

  // 3. Tilting X-Ray Lightbox Assembly (Zeroed Rest Pose)
  const boardPivot = markNamedPart(mountPivotAtLocal('board_tilt_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'board_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 15] }
  }));

  // Twin trunnion hub axles bridging vertical columns into lightbox sides
  const hubGeo = makeLatheProfile([
    [0, -0.036 * S], [L.rHub, -0.036 * S], [L.rHub, 0.036 * S], [0, 0.036 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const hub = makeMesh(`board_trunnion_hub_${sx > 0 ? 'l' : 'r'}`, hubGeo, matSteel);
    hub.rotation.z = Math.PI * 0.5;
    hub.position.set(sx * (L.boardW * 0.5 + 0.024 * S), 0, 0);
    boardPivot.add(hub);
  }
  hubGeo.dispose();

  const housingGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.bezelW, L.recessD, 0.014 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('lightbox_housing', housingGeo, matBody));
  boardPivot.add(housingMesh);
  housingGeo.dispose();

  // Backlit screen diffuser slab seated cleanly inside front recess
  const screenW = L.boardW - L.bezelW * 2.08;
  const screenH = L.boardH - L.bezelW * 2.18 - 0.034 * S;
  const screenY = 0.016 * S;
  const screenSlabZ = L.boardD * 0.5 - L.recessD + 0.008 * S;
  const screenSlab = markNamedPart(makeMesh('lightbox_screen_slab', makeRoundedBox(screenW, screenH, 0.012 * S, 0.004 * S, 1, 2.5), matBody));
  screenSlab.position.set(0, screenY, screenSlabZ);
  boardPivot.add(screenSlab);

  mountSurfaceDecal('xray_radiograph_display', screenSlab, matScreenDecal, [screenW * 0.985, screenH * 0.985], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: boardPivot
  });

  // Top chrome spring-clip gripper rail + individual film clips
  const clipRail = markNamedPart(makeMesh('lightbox_clip_rail', bakeConvexEdgeHighlight(makeRoundedBox(screenW + 0.016 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matSteel));
  clipRail.position.set(0, screenY + screenH * 0.5 + 0.008 * S, L.boardD * 0.5 + 0.004 * S);
  boardPivot.add(clipRail);

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const clipCount = L.filmPanels * 2;
  for (let i = 0; i < clipCount; i++) {
    const u = (i + 0.5) / clipCount - 0.5;
    const clip = makeMesh(`lightbox_film_clip_${i + 1}`, clipGeo, matDark);
    clip.position.set(u * screenW * 0.88, screenY + screenH * 0.5 - 0.004 * S, L.boardD * 0.5 + 0.012 * S);
    boardPivot.add(clip);
  }
  clipGeo.dispose();

  // Bottom film catch ledge & control console strip
  const bottomLedge = makeMesh('lightbox_bottom_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.04 * S, 0.024 * S, 0.038 * S, 0.006 * S, 1, 2.5)), matTrim);
  bottomLedge.position.set(0, -L.boardH * 0.5 + 0.026 * S, L.boardD * 0.5 + 0.012 * S);
  boardPivot.add(bottomLedge);

  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob, 0], [L.rKnob * 0.92, 0.018 * S], [L.rKnob * 0.72, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const dimmerKnob = markNamedPart(makeMesh('lightbox_dimmer_knob', knobGeo, matDark));
  dimmerKnob.rotation.x = Math.PI * 0.5;
  dimmerKnob.position.set(L.boardW * 0.5 - 0.11 * S, -L.boardH * 0.5 + 0.044 * S, L.boardD * 0.5 + 0.006 * S);
  boardPivot.add(dimmerKnob);
  knobGeo.dispose();

  const powerSwitch = makeMesh('lightbox_power_switch', makeRoundedBox(0.028 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4), matTrim);
  powerSwitch.position.set(L.boardW * 0.5 - 0.165 * S, -L.boardH * 0.5 + 0.044 * S, L.boardD * 0.5 + 0.008 * S);
  boardPivot.add(powerSwitch);

  const statusLed = markNamedPart(makeMesh('lightbox_status_led', new THREE.SphereGeometry(0.009 * S, 10, 8), matLed, false));
  statusLed.position.set(L.boardW * 0.5 - 0.062 * S, -L.boardH * 0.5 + 0.044 * S, L.boardD * 0.5 + 0.008 * S);
  boardPivot.add(statusLed);

  // Top crown vent trim & corner bumpers (Top-Down polish)
  const topVent = makeMesh('lightbox_top_vent', makeRoundedBox(L.boardW * 0.62, 0.016 * S, 0.046 * S, 0.006 * S, 1, 2.5), matDark);
  topVent.position.set(0, L.boardH * 0.5 + 0.004 * S, -0.01 * S);
  boardPivot.add(topVent);

  // Rear service panel, cooling louvers & spec plate (Back-3/4 polish)
  const rearPanel = markNamedPart(makeMesh('lightbox_rear_service_panel', makeRecessedPanel(L.boardW * 0.72, L.boardH * 0.58, 0.022 * S, 0.026 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' }), matBody));
  rearPanel.position.set(0, 0.02 * S, -L.boardD * 0.5 - 0.008 * S);
  boardPivot.add(rearPanel);

  const louverGeo = makeRoundedBox(L.boardW * 0.54, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`lightbox_rear_louver_${li + 1}`, louverGeo, matDark);
    louver.position.set(0, 0.14 * S - li * 0.032 * S, -L.boardD * 0.5 - 0.014 * S);
    boardPivot.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('lightbox_rear_spec_plate', rearPanel, matRearPlate, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: boardPivot
  });

  // Rear power cord junction box
  const cordBox = makeMesh('lightbox_cord_junction', makeRoundedBox(0.068 * S, 0.056 * S, 0.032 * S, 0.008 * S, 1, 2.4), matDark);
  cordBox.position.set(-L.boardW * 0.24, -L.boardH * 0.34, -L.boardD * 0.5 - 0.014 * S);
  boardPivot.add(cordBox);

  // 4. Optional Swing-Out Side Accessory Tray (Macro Asymmetry & Structure Knob)
  if (L.hasAccessoryTray) {
    const trayPivot = markNamedPart(mountPivotAtLocal('side_tray_pivot', animGroup, [L.columnX, 1.02 * S, 0], {
      role: 'accessory_arm',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-80, 80] }
    }));

    const clampCollar = makeMesh('side_tray_collar', makeRoundedBox(0.062 * S, 0.052 * S, 0.062 * S, 0.010 * S, 1, 2.5), matDark);
    trayPivot.add(clampCollar);

    makeStrutBetween('side_tray_arm', [0.02 * S, 0, 0], [0.16 * S, 0.02 * S, 0.04 * S], 0.012 * S, matSteel, { parent: trayPivot, embed: 0.012 * S });

    const trayPan = markNamedPart(makeMesh('side_tray_pan', makeRecessedPanel(0.24 * S, 0.026 * S, 0.18 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matSteel));
    trayPan.position.set(0.22 * S, 0.024 * S, 0.04 * S);
    trayPivot.add(trayPan);

    // Magnifying loupe & grease pencil resting on side tray
    const loupeRing = makeMesh('side_tray_loupe_ring', new THREE.TorusGeometry(0.032 * S, 0.007 * S, 8, 16), matDark);
    loupeRing.rotation.x = Math.PI * 0.5;
    loupeRing.position.set(0.21 * S, 0.040 * S, 0.03 * S);
    const loupeHandle = makeMesh('side_tray_loupe_handle', makeRoundedBox(0.014 * S, 0.014 * S, 0.058 * S, 0.005 * S, 1, 2.4), matTrim);
    loupeHandle.position.set(0.24 * S, 0.040 * S, 0.075 * S);
    loupeHandle.rotation.y = 0.42;
    trayPivot.add(loupeRing, loupeHandle);
  }

  // 5. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.shelfY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', boardPivot, [0, L.boardH * 0.5 + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_xray_stand_body',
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