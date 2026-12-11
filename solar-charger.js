// Asset: solar_charger | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rugged folding portable solar charger with hinged photovoltaic lid, deployable side wings, MPPT OLED hub & kickstand
export const meta = {
  id: 'solar_charger',
  name: 'Portable Solar Charger',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'power_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'solar', 'charger', 'powerbank', 'energy', 'prop', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed MPPT power hub cavity for placing phones, batteries, or small camp electronics',
    top_stack: 'Top center of the main hinged solar panel lid when closed',
    slot_1: 'Front USB-C/USB-A charging port bay for connecting camp cables or power tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_orange',
      options: ['expedition_orange', 'tactical_olive', 'arctic_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    hasSideWings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Expedition Tri-Panel',
      values: { colorway: 'expedition_orange', accentColor: '', panelWidth: 0.54, hasSideWings: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Folded Bank',
      values: { colorway: 'tactical_olive', accentColor: '', panelWidth: 0.42, hasSideWings: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Arctic Max Array',
      values: { colorway: 'arctic_slate', accentColor: '', panelWidth: 0.68, hasSideWings: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Camp Lantern Mode',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', panelWidth: 0.56, hasSideWings: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Single-Panel Deck',
      values: { colorway: 'arctic_slate', accentColor: '#00E5FF', panelWidth: 0.62, hasSideWings: false, openAmount: 0.55, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'portable_power_station',
    'insulated_camp_thermos',
    'folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_orange', 'tactical_olive', 'arctic_slate'], 'expedition_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelWidth = clamp(options.panelWidth, 0.42, 0.68, 0.54);
  const hasSideWings = options.hasSideWings !== undefined ? Boolean(options.hasSideWings) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelWidth, hasSideWings, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    expedition_orange: { body: '#D9642A', rubber: '#2E333B', metal: '#B4C0CC', darkMetal: '#3E4652', strap: '#5A3A22', led: '#00E5FF', lantern: '#FF9E2C' },
    tactical_olive:    { body: '#4D5D42', rubber: '#282C30', metal: '#8E99A8', darkMetal: '#343A40', strap: '#4E4332', led: '#3FB950', lantern: '#FFB347' },
    arctic_slate:      { body: '#5A6B7C', rubber: '#2C323B', metal: '#C6D2DE', darkMetal: '#3C4654', strap: '#384659', led: '#00E5FF', lantern: '#FFF0C2' }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_orange;
  const ledHex = resolveHex(accentColor, pal.led);
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const S = scaleVal;
  const baseW = panelWidth * S;
  const baseH = 0.092 * S;
  const baseD = 0.36 * S;
  const footH = 0.020 * S;
  const lidH = 0.038 * S;
  const wingW = Math.max(0.24 * S, baseW * 0.56);
  const wingH = 0.028 * S;
  const wingD = baseD * 0.90;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rHinge = 0.015 * S;
  const rBolt = 0.007 * S;
  const rLegTube = 0.009 * S;
  const rCarabiner = 0.028 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, wingW, wingH, wingD,
    lidHingeY, lidHingeZ, rHinge, rBolt, rLegTube, rCarabiner, hasSideWings, smoothVal
  });

  const matBody = makeMat('mat_charger_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.05, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_charger_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_charger_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_charger_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matStrap = makeMat('mat_charger_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_charger_glass', 'glass_clear', {
    color: '#9BD8F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_charger_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLantern = makeMat('mat_charger_lantern', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.20, metalness: 0.04,
    emissive: lanternHex, emissiveIntensity: nightMode ? 1.55 : 0.08,
    dayEmissive: lanternHex, dayEmissiveIntensity: 0.08,
    nightEmissive: lanternHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const drawSolarCellGrid = (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1F3C';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 4;
    const rows = 3;
    const pad = 10;
    const cw = (w - pad * (cols + 1)) / cols;
    const ch = (h - pad * (rows + 1)) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = pad + c * (cw + pad);
        const y = pad + r * (ch + pad);
        const grad = ctx2d.createLinearGradient(x, y, x + cw, y + ch);
        grad.addColorStop(0, '#123163');
        grad.addColorStop(0.5, '#1B498A');
        grad.addColorStop(1, '#0F2852');
        ctx2d.fillStyle = grad;
        ctx2d.fillRect(x, y, cw, ch);

        ctx2d.strokeStyle = 'rgba(180,210,240,0.22)';
        ctx2d.lineWidth = 1.5;
        for (let k = 1; k < 6; k++) {
          const ly = y + (ch * k) / 6;
          ctx2d.beginPath();
          ctx2d.moveTo(x, ly);
          ctx2d.lineTo(x + cw, ly);
          ctx2d.stroke();
        }
        ctx2d.fillStyle = '#B8C8D8';
        ctx2d.fillRect(x + cw * 0.28, y, 3, ch);
        ctx2d.fillRect(x + cw * 0.70, y, 3, ch);

        ctx2d.fillStyle = '#D0DCE8';
        const d = 8;
        for (const [cx, cy] of [[x, y], [x + cw, y], [x, y + ch], [x + cw, y + ch]]) {
          ctx2d.beginPath();
          ctx2d.moveTo(cx, cy - d);
          ctx2d.lineTo(cx + d, cy);
          ctx2d.lineTo(cx, cy + d);
          ctx2d.lineTo(cx - d, cy);
          ctx2d.closePath();
          ctx2d.fill();
        }
      }
    }
    ctx2d.strokeStyle = '#9BB2C8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  };

  const matSolarDecal = makeCanvasDecal('mat_charger_solar_decal', drawSolarCellGrid, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.36, transparent: false
  });

  const matOledDecal = makeCanvasDecal('mat_charger_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('SOLAR 94%', 28, 72, w - 180);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('24.2W MPPT', 28, 128, w - 180);

    ctx2d.fillStyle = '#94B8D0';
    ctx2d.font = '26px monospace';
    ctx2d.fillText('USB-C PD 5V/3A', 28, 186, w - 56);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(w - 138, 34, 102, 52);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(w - 36, 48, 10, 24);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? '#3FB950' : '#00E5FF';
      ctx2d.fillRect(w - 128 + i * 22, 44, 16, 32);
    }
  }, {
    width: 512, height: 224, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  const matSpecDecal = makeCanvasDecal('mat_charger_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EEF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SOLAR HUB 24W', 18, 46, w - 36);
    ctx2d.fillStyle = '#B0BCC8';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('IP67 · LiFePO4 20Ah', 18, 86, w - 36);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.20, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_orange;
    const lHex = rHex(applied.accentColor, p.led);
    const campHex = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_charger_body) matByName.mat_charger_body.color.set(p.body);
    if (matByName.mat_charger_rubber) matByName.mat_charger_rubber.color.set(p.rubber);
    if (matByName.mat_charger_metal) matByName.mat_charger_metal.color.set(p.metal);
    if (matByName.mat_charger_dark_metal) matByName.mat_charger_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_charger_strap) matByName.mat_charger_strap.color.set(p.strap);
    if (matByName.mat_charger_led) {
      matByName.mat_charger_led.color.set(lHex);
      setDayEmissive(matByName.mat_charger_led, lHex, 0.28);
      setNightEmissive(matByName.mat_charger_led, lHex, 1.45);
    }
    if (matByName.mat_charger_lantern) {
      setDayEmissive(matByName.mat_charger_lantern, campHex, 0.08);
      setNightEmissive(matByName.mat_charger_lantern, campHex, 1.55);
    }
    if (matByName.mat_charger_oled_decal) {
      setDayEmissive(matByName.mat_charger_oled_decal, lHex, 0.35);
      setNightEmissive(matByName.mat_charger_oled_decal, lHex, 1.15);
    }
  });

  // 1. Primary Base Housing (Hollow Recessed Power Hub)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.044 * S, L.baseH * 0.48, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('charger_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubberized corner bumpers, feet & hex socket bolts
  const footGeo = makeRoundedBox(0.084 * S, L.footH + 0.008 * S, 0.084 * S, 0.010 * S, 2, L.smoothVal);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.012 * S, 0.068 * S, 0.014 * S, 2, L.smoothVal));
  const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.008 * S], [L.rBolt * 0.55, 0.011 * S], [0, 0.011 * S]], 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`charger_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.056 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`charger_bumper_${tag}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`charger_bolt_${tag}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.footH + L.baseH + 0.001 * S, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); bumperGeo.dispose(); boltGeo.dispose();

  // Front & side rubber grip ribs + camp LED light bar + front latch clasp
  const sideRibGeo = makeRoundedBox(0.018 * S, 0.026 * S, L.baseD * 0.42, 0.006 * S, 2, L.smoothVal);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`charger_side_grip_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matRubber);
    rib.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.46, 0);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  const lanternBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.46, 0.032 * S, 0.024 * S, 0.007 * S, 2, L.smoothVal));
  const lanternBezel = markNamedPart(makeMesh('charger_lantern_bezel', lanternBezelGeo, matDarkMetal));
  lanternBezel.position.set(-L.baseW * 0.14, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.004 * S);
  animGroup.add(lanternBezel);
  lanternBezelGeo.dispose();

  const lanternBarGeo = makeRoundedBox(L.baseW * 0.40, 0.018 * S, 0.016 * S, 0.005 * S, 2, L.smoothVal);
  const lanternBar = markNamedPart(makeMesh('charger_lantern_bar', lanternBarGeo, matLantern, false));
  lanternBar.position.set(-L.baseW * 0.14, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lanternBar);
  lanternBarGeo.dispose();

  // Front USB-C / USB-A weatherproof port bay
  const portBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.125 * S, 0.044 * S, 0.026 * S, 0.010 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }));
  const portBay = markNamedPart(makeMesh('charger_usb_bay', portBayGeo, matDarkMetal));
  portBay.position.set(L.baseW * 0.24, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(portBay);
  portBayGeo.dispose();

  const usbAGeo = makeRoundedBox(0.026 * S, 0.013 * S, 0.014 * S, 0.002 * S, 1, 2.8);
  const usbCGeo = makeRoundedBox(0.018 * S, 0.009 * S, 0.014 * S, 0.004 * S, 1, 2.8);
  for (const [idx, ox] of [[-0.032, 'a1'], [0.002, 'c1'], [0.032, 'c2']].entries()) {
    const isA = ox[1] === 'a1';
    const port = makeMesh(`charger_port_${ox[1]}`, isA ? usbAGeo : usbCGeo, matMetal);
    port.position.set(L.baseW * 0.24 + ox[0] * S, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(port);
  }
  usbAGeo.dispose(); usbCGeo.dispose();

  // Interior MPPT Control Deck (inside base recess)
  const recessFloorY = L.footH + L.baseH * 0.54;
  const deckGeo = makeRoundedBox(L.baseW - 0.098 * S, 0.018 * S, L.baseD - 0.098 * S, 0.008 * S, 2, L.smoothVal);
  const deckMesh = markNamedPart(makeMesh('charger_control_deck', deckGeo, matDarkMetal));
  deckMesh.position.set(0, recessFloorY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // OLED Telemetry Screen + Glass Cover
  const oledW = Math.min(0.24 * S, L.baseW * 0.44);
  const oledD = 0.115 * S;
  const oledFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(oledW + 0.018 * S, 0.016 * S, oledD + 0.018 * S, 0.006 * S, 2, L.smoothVal));
  const oledFrame = markNamedPart(makeMesh('charger_oled_frame', oledFrameGeo, matMetal));
  oledFrame.position.set(-L.baseW * 0.12, recessFloorY + 0.012 * S, 0.01 * S);
  animGroup.add(oledFrame);
  oledFrameGeo.dispose();

  mountSurfaceDecal('charger_oled_screen', oledFrame, matOledDecal, [oledW, oledD], {
    face: '+y', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const oledGlassGeo = makeRoundedBox(oledW + 0.004 * S, 0.004 * S, oledD + 0.004 * S, 0.002 * S, 1, 2.5);
  const oledGlass = makeMesh('charger_oled_glass', oledGlassGeo, matGlass, false);
  oledGlass.position.set(-L.baseW * 0.12, recessFloorY + 0.026 * S, 0.01 * S);
  animGroup.add(oledGlass);
  oledGlassGeo.dispose();

  // Tactile Power Button + Glowing Ring + 4 Battery Status LEDs
  const pwrRingGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.014 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]], 16);
  const pwrRing = markNamedPart(makeMesh('charger_power_button', pwrRingGeo, matRubber));
  pwrRing.position.set(L.baseW * 0.22, recessFloorY + 0.008 * S, -0.028 * S);
  animGroup.add(pwrRing);
  pwrRingGeo.dispose();

  const pwrGlow = makeMesh('charger_power_glow', new THREE.TorusGeometry(0.016 * S, 0.0035 * S, 8, 16), matLed, false);
  pwrGlow.rotation.x = Math.PI / 2;
  pwrGlow.position.set(L.baseW * 0.22, recessFloorY + 0.024 * S, -0.028 * S);
  animGroup.add(pwrGlow);

  const pipGeo = makeRoundedBox(0.018 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const pip = makeMesh(`charger_led_pip_${i + 1}`, pipGeo, matLed, false);
    pip.position.set(L.baseW * 0.14 + i * 0.028 * S, recessFloorY + 0.014 * S, 0.052 * S);
    animGroup.add(pip);
  }
  pipGeo.dispose();

  // Rear Back-3/4 Detail: Aluminum Heatsink Fins, Spec Plaque, Nylon Carry Loop & Carabiner
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.34, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`charger_heatsink_fin_${i + 1}`, finGeo, matDarkMetal);
    fin.position.set(-L.baseW * 0.18, L.footH + 0.018 * S + i * 0.016 * S, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  mountSurfaceDecal('charger_rear_spec_plaque', baseMesh, matSpecDecal, [0.14 * S, 0.056 * S], {
    face: '-z', offsetUV: [-L.baseW * 0.18, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Asymmetric Rear-Right Nylon Strap Loop & Forged Carabiner
  const strapPts = [
    [L.baseW * 0.34, L.footH + L.baseH * 0.56, -L.baseD * 0.5 + 0.012 * S],
    [L.baseW * 0.36, L.footH + L.baseH * 0.56, -L.baseD * 0.5 - 0.036 * S],
    [L.baseW * 0.30, L.footH + L.baseH * 0.56, -L.baseD * 0.5 - 0.044 * S],
    [L.baseW * 0.28, L.footH + L.baseH * 0.56, -L.baseD * 0.5 + 0.012 * S]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 12, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] });
  const strapMesh = markNamedPart(makeMesh('charger_carry_strap', strapGeo, matStrap));
  animGroup.add(strapMesh);
  strapGeo.dispose();

  const carabinerGeo = new THREE.TorusGeometry(L.rCarabiner, 0.0055 * S, 8, 18);
  const carabiner = markNamedPart(makeMesh('charger_carabiner', carabinerGeo, matMetal));
  carabiner.rotation.x = Math.PI / 2;
  carabiner.position.set(L.baseW * 0.33, L.footH + L.baseH * 0.56, -L.baseD * 0.5 - 0.056 * S);
  animGroup.add(carabiner);
  carabinerGeo.dispose();

  // Rear Articulated Kickstand (Zeroed Rest Pose, never dips below y = 0)
  const kickstandPivot = markNamedPart(mountPivotAtLocal('kickstand_pivot', animGroup, [0, L.footH + L.baseH * 0.72, -L.baseD * 0.5 - 0.004 * S], {
    role: 'kickstand_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 48] },
    defaultOpenRatio: openAmount
  }));
  const kickstandOffset = makeOffsetGroup(kickstandPivot, 'kickstand_offset', { rot: [openAmount * 0.58, 0, 0] });

  const kickSpan = L.baseW * 0.24;
  const kickLen = 0.074 * S;
  const kickGeo = makeTaperedTube([
    [-kickSpan, 0, 0.010 * S],
    [-kickSpan, -kickLen, -0.006 * S],
    [kickSpan, -kickLen, -0.006 * S],
    [kickSpan, 0, 0.010 * S]
  ], L.rLegTube, 18, 8, { profile: 'round' });
  const kickMesh = markNamedPart(makeMesh('charger_kickstand_frame', kickGeo, matMetal));
  kickstandOffset.add(kickMesh);
  kickGeo.dispose();

  const kickPadGeo = makeRoundedBox(kickSpan * 1.4, 0.016 * S, 0.020 * S, 0.006 * S, 2, L.smoothVal);
  const kickPad = makeMesh('charger_kickstand_pad', kickPadGeo, matRubber);
  kickPad.position.set(0, -kickLen, -0.006 * S);
  kickstandOffset.add(kickPad);
  kickPadGeo.dispose();

  // Rear Twin Barrel Hinge Knuckles connecting Base & Lid
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.042 * S], [L.rHinge, -0.042 * S], [L.rHinge, 0.042 * S], [0, 0.042 * S]
  ], 12);
  for (const [hi, hx] of [[-L.baseW * 0.30, 'l'], [L.baseW * 0.30, 'r']].entries()) {
    const knuckle = makeMesh(`charger_lid_hinge_${hx[1]}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(hx[0], L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 2. Primary Hinged Solar Panel Lid (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.baseW, L.lidH, L.baseD, 0.032 * S, L.lidH * 0.42, 0.010 * S, { upAxis: '+y' }));
  const lidMesh = markNamedPart(makeMesh('solar_lid_frame', lidFrameGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidFrameGeo.dispose();

  const cellW = L.baseW - 0.072 * S;
  const cellD = L.baseD - 0.072 * S;
  const topCellPlateGeo = makeRoundedBox(cellW, 0.012 * S, cellD, 0.004 * S, 1, 2.5);
  const topCellPlate = markNamedPart(makeMesh('solar_lid_cells_top', topCellPlateGeo, matDarkMetal));
  topCellPlate.position.set(0, L.lidH * 0.68, L.baseD * 0.5);
  lidOffset.add(topCellPlate);

  mountSurfaceDecal('solar_lid_array_top', topCellPlate, matSolarDecal, [cellW * 0.96, cellD * 0.96], {
    face: '+y', surfaceOffset: 0.003 * S, parent: lidOffset
  });

  const topGlassGeo = makeRoundedBox(cellW + 0.008 * S, 0.005 * S, cellD + 0.008 * S, 0.003 * S, 1, 2.5);
  const topGlass = markNamedPart(makeMesh('solar_lid_glass_top', topGlassGeo, matGlass, false));
  topGlass.position.set(0, L.lidH * 0.96, L.baseD * 0.5);
  lidOffset.add(topGlass);

  // Inner Solar Array on Lid Underside (visible when opened)
  const innerCellPlate = makeMesh('solar_lid_cells_inner', topCellPlateGeo, matDarkMetal);
  innerCellPlate.position.set(0, 0.004 * S, L.baseD * 0.5);
  lidOffset.add(innerCellPlate);
  mountSurfaceDecal('solar_lid_array_inner', innerCellPlate, matSolarDecal, [cellW * 0.92, cellD * 0.92], {
    face: '-y', surfaceOffset: 0.003 * S, parent: lidOffset
  });
  topCellPlateGeo.dispose(); topGlassGeo.dispose();

  // Lid Front Clasp Latch
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.016 * S], [0.042 * S, 0.016 * S], [0.034 * S, -0.022 * S], [-0.034 * S, -0.022 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const latchMesh = markNamedPart(makeMesh('solar_lid_latch', latchGeo, matMetal));
  latchMesh.position.set(0, 0.006 * S, L.baseD + 0.006 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 3. Optional Articulated Side Solar Wing Panels (`hasSideWings`)
  if (L.hasSideWings) {
    const wingFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.wingW, L.wingH, L.wingD, 0.024 * S, L.wingH * 0.45, 0.008 * S, { upAxis: '+y' }));
    const wCellW = L.wingW - 0.056 * S;
    const wCellD = L.wingD - 0.056 * S;
    const wingCellGeo = makeRoundedBox(wCellW, 0.010 * S, wCellD, 0.003 * S, 1, 2.5);
    const wingGlassGeo = makeRoundedBox(wCellW + 0.006 * S, 0.004 * S, wCellD + 0.006 * S, 0.002 * S, 1, 2.5);
    const wingBumperGeo = makeRoundedBox(0.036 * S, L.wingH + 0.008 * S, 0.036 * S, 0.008 * S, 2, L.smoothVal);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const wPivotX = sx * (L.baseW * 0.5 + 0.014 * S);
      const wPivotY = L.footH + L.baseH * 0.54;
      const wPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, animGroup, [wPivotX, wPivotY, 0], {
        role: `solar_wing_${side}`,
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: sx > 0 ? [0, 68] : [-68, 0] },
        defaultOpenRatio: openAmount
      }));
      const wOffset = makeOffsetGroup(wPivot, `wing_${side}_offset`, { rot: [0, 0, sx * (0.08 + openAmount * 0.38)] });

      // Twin mechanical hinge bridges linking base wall to wing panel
      for (const sz of [-1, 1]) {
        const hz = sz * (L.wingD * 0.28);
        makeStrutBetween(
          `wing_${side}_hinge_${sz > 0 ? 'f' : 'b'}`,
          [sx * (L.baseW * 0.5 - 0.016 * S), wPivotY, hz],
          [sx * (L.baseW * 0.5 + 0.022 * S), wPivotY, hz],
          0.011 * S, matMetal, { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
        );
      }

      const wFrame = markNamedPart(makeMesh(`solar_wing_${side}_frame`, wingFrameGeo, matBody));
      wFrame.position.set(sx * (L.wingW * 0.5 + 0.004 * S), 0, 0);
      wOffset.add(wFrame);

      const wCell = makeMesh(`solar_wing_${side}_cells`, wingCellGeo, matDarkMetal);
      wCell.position.set(sx * (L.wingW * 0.5 + 0.004 * S), L.wingH * 0.16, 0);
      wOffset.add(wCell);

      mountSurfaceDecal(`solar_wing_${side}_array`, wCell, matSolarDecal, [wCellW * 0.95, wCellD * 0.95], {
        face: '+y', surfaceOffset: 0.003 * S, parent: wOffset
      });

      const wGlass = makeMesh(`solar_wing_${side}_glass`, wingGlassGeo, matGlass, false);
      wGlass.position.set(sx * (L.wingW * 0.5 + 0.004 * S), L.wingH * 0.44, 0);
      wOffset.add(wGlass);

      for (const sz of [-1, 1]) {
        const wb = makeMesh(`solar_wing_${side}_bumper_${sz > 0 ? 'f' : 'b'}`, wingBumperGeo, matRubber);
        wb.position.set(sx * (L.wingW - 0.008 * S), 0, sz * (L.wingD * 0.5 - 0.012 * S));
        wOffset.add(wb);
      }
    }
    wingFrameGeo.dispose(); wingCellGeo.dispose(); wingGlassGeo.dispose(); wingBumperGeo.dispose();
  }

  // 4. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, recessFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.24, L.footH + L.baseH * 0.48, L.baseD * 0.5 + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(baseMesh, {
    name: 'col_charger_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_charger_lid',
    type: 'box',
    parentNode: lidOffset,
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