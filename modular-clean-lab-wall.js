// Asset: modular_clean_lab_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked ISO-5 cleanroom laboratory wall with hinged sterilization pass-through hatch,
// recessed telemetry console, HEPA laminar plenum, and rear utility service chase.

export const meta = {
    id: 'modular_clean_lab_wall',
    name: 'Modular Clean Laboratory Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_wall'],
    sceneTags: ['laboratory', 'cleanroom', 'wall', 'modular', 'clinical', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iso_white', options: ['iso_white', 'sterile_mint', 'biosafety_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasHepaUnit: { type: 'boolean', group: 'structure', default: true },
        hasHandrailAndConduit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'ISO-5 Cleanroom Wall',
            values: { colorway: 'iso_white', accentColor: '', wallHeight: 3.0, hasHepaUnit: true, hasHandrailAndConduit: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Partition',
            values: { colorway: 'iso_white', accentColor: '', wallHeight: 2.6, hasHepaUnit: false, hasHandrailAndConduit: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Pass-Through',
            values: { colorway: 'sterile_mint', accentColor: '', wallHeight: 3.4, hasHepaUnit: true, hasHandrailAndConduit: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night UV Sterilization',
            values: { colorway: 'biosafety_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasHepaUnit: true, hasHandrailAndConduit: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mint Corridor Rail Wall',
            values: { colorway: 'sterile_mint', accentColor: '#2EE6A6', wallHeight: 3.2, hasHepaUnit: false, hasHandrailAndConduit: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_lab_airlock_door',
        'modular_lab_corner_pillar',
        'cleanroom_biosafety_cabinet',
        'lab_specimen_cryo_rack'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iso_white', 'sterile_mint', 'biosafety_slate'], 'iso_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasHepaUnit = options.hasHepaUnit !== undefined ? Boolean(options.hasHepaUnit) : true;
    const hasHandrailAndConduit = options.hasHandrailAndConduit !== undefined ? Boolean(options.hasHandrailAndConduit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasHepaUnit, hasHandrailAndConduit, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        iso_white: { panel: '#E8EEF2', trim: '#C6D2DC', steel: '#B4C0CC', dark: '#39424E', glass: '#9CE0F8', led: '#00E5FF', screenBg: '#0E1F2D' },
        sterile_mint: { panel: '#D6EBE5', trim: '#A8CEC5', steel: '#B2C0C8', dark: '#35454A', glass: '#9AEAD8', led: '#2EE6A6', screenBg: '#0D2624' },
        biosafety_slate: { panel: '#5A6674', trim: '#414B57', steel: '#A8B6C4', dark: '#272E38', glass: '#84CEF0', led: '#00E5FF', screenBg: '#0B1622' }
    };
    const pal = PALETTES[colorway] || PALETTES.iso_white;
    const ledHex = resolveHex(accentColor, pal.led);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        kickH: 0.22,
        corniceH: 0.20,
        bayW: 0.84,
        bayH: 0.90,
        bayBotY: 0.94,
        bayTopY: 1.84,
        railY: 0.66,
        smooth: roleProfile.smoothness || 2.4
    });

    const matPanel = makeMat('mat_lab_panel', 'primary_surface', {
        color: pal.panel,
        roughness: 0.78,
        metalness: 0.02,
        microTexture: true,
        microKind: 'panel_lines',
        normalScale: 0.22,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_lab_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.56,
        metalness: 0.14,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_lab_gasket', 'secondary_trim', {
        color: pal.dark,
        roughness: 0.84,
        metalness: 0.04
    });
    const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matLed = makeMat('mat_lab_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalScreen = makeCanvasDecal('decal_lab_telemetry', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ledHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = ledHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('ISO-5 CLEANROOM', 28, 56, w - 56);
        ctx.fillStyle = '#D8F6FF';
        ctx.font = 'bold 46px monospace';
        ctx.fillText('+15.4 Pa', 28, 128, w - 56);
        ctx.fillStyle = '#7CE8C8';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('20.5 C  |  42% RH', 28, 178, w - 56);
        ctx.fillStyle = '#1E3A4C';
        ctx.fillRect(28, 200, w - 56, 26);
        ctx.fillStyle = ledHex;
        ctx.fillRect(28, 200, Math.round((w - 56) * 0.78), 26);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.16,
        metalness: 0.05,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const decalPlacard = makeCanvasDecal('decal_lab_placard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F6FAFC';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#2B5B78';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#1F5E85';
        ctx.fillRect(16, 16, w - 32, 62);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CLASS 100', w * 0.5, 58, w - 48);
        ctx.fillStyle = '#1E2C38';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('POSITIVE', w * 0.5, 134, w - 48);
        ctx.fillText('PRESSURE', w * 0.5, 172, w - 48);
        ctx.fillStyle = '#2E8B57';
        ctx.fillRect(46, 198, w - 92, 26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('STERILE ZONE', w * 0.5, 218, w - 104);
    }, {
        width: 256,
        height: 256,
        transparent: true,
        roughness: 0.36,
        metalness: 0.02
    });

    const decalGauge = makeCanvasDecal('decal_lab_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#F4F8FA';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#33414E';
        ctx.lineWidth = 6;
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
            ctx.strokeStyle = i >= 6 ? '#D94B4B' : '#2E3A46';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * (r * 0.70), cy + Math.sin(a) * (r * 0.70));
            ctx.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
            ctx.stroke();
        }
        ctx.strokeStyle = '#D94B4B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.65) * (r * 0.68), cy + Math.sin(-0.65) * (r * 0.68));
        ctx.stroke();
        ctx.fillStyle = '#2B3540';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2B3540';
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('Pa', cx, cy + r * 0.52, w * 0.5);
    }, {
        width: 256,
        height: 256,
        transparent: true,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iso_white;
        const led = rHex(applied.accentColor, p.led);
        if (matByName.mat_lab_panel) matByName.mat_lab_panel.color.set(p.panel);
        if (matByName.mat_lab_trim) matByName.mat_lab_trim.color.set(p.trim);
        if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
        if (matByName.mat_lab_gasket) matByName.mat_lab_gasket.color.set(p.dark);
        if (matByName.mat_lab_glass) matByName.mat_lab_glass.color.set(p.glass);
        if (matByName.mat_lab_led) {
            matByName.mat_lab_led.color.set(led);
            setDayEmissive(matByName.mat_lab_led, led, 0.32);
            setNightEmissive(matByName.mat_lab_led, led, 1.55);
        }
    });

    // ---- Primary 2.000m Seamless Wall Structure (Zero Coplanar Overlap) ----
    const lowerCore = markNamedPart(makeMesh(
        'wall_core_lower',
        makeRoundedBox(L.wallW, L.bayBotY, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPanel
    ));
    lowerCore.position.set(0, L.bayBotY * 0.5, 0);
    animGroup.add(lowerCore);

    const upperH = L.wallH - L.corniceH - L.bayTopY;
    const upperCore = markNamedPart(makeMesh(
        'wall_core_upper',
        makeRoundedBox(L.wallW, upperH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPanel
    ));
    upperCore.position.set(0, L.bayTopY + upperH * 0.5, 0);
    animGroup.add(upperCore);

    const sidePierW = (L.wallW - L.bayW) * 0.5;
    const pierGeo = makeRoundedBox(sidePierW, L.bayH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pierMeshes = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matPanel));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.bayBotY + L.bayH * 0.5, 0);
        animGroup.add(pier);
        pierMeshes[tag] = pier;
    }
    pierGeo.dispose();

    const kickplate = markNamedPart(makeMesh(
        'wall_kickplate',
        makeRoundedBox(L.wallW, L.kickH, L.wallD + 0.024, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matSteel
    ));
    kickplate.position.set(0, L.kickH * 0.5, 0);
    animGroup.add(kickplate);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] })),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const revealH = L.wallH - L.corniceH - L.kickH - 0.016;
    const revealGeo = makeRoundedBox(0.026, revealH, L.wallD + 0.016, 0.005, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const reveal = makeMesh(`wall_reveal_strip_${tag}`, revealGeo, matTrim);
        reveal.position.set(sgn * 0.94, L.kickH + 0.008 + revealH * 0.5, 0);
        animGroup.add(reveal);
    }
    revealGeo.dispose();

    // ---- Center Recessed Sterilization Pass-Through Chamber & Hinged Hatch ----
    const chamber = markNamedPart(makeMesh(
        'passthrough_chamber',
        makeRecessedPanel(L.bayW - 0.008, L.bayH - 0.008, L.wallD - 0.014, 0.048, 0.22, 0.008),
        matSteel
    ));
    chamber.position.set(0, L.bayBotY + L.bayH * 0.5, 0.002);
    chamber.userData.aoOccluder = false;
    animGroup.add(chamber);

    const bayBezel = markNamedPart(makeMesh(
        'passthrough_outer_bezel',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW + 0.056, L.bayH + 0.056, 0.026, 0.042, 0.020, 0.006, { omitBack: true })),
        matTrim
    ));
    bayBezel.position.set(0, L.bayBotY + L.bayH * 0.5, L.wallD * 0.5 + 0.012);
    animGroup.add(bayBezel);

    const interiorShelf = markNamedPart(makeMesh(
        'passthrough_shelf',
        makeRoundedBox(L.bayW - 0.13, 0.024, 0.18, 0.005, 1, L.smooth),
        matSteel
    ));
    interiorShelf.position.set(0, L.bayBotY + 0.14, 0.02);
    animGroup.add(interiorShelf);

    const uvBar = makeMesh(
        'passthrough_uv_tube',
        makeRoundedBox(L.bayW - 0.22, 0.026, 0.026, 0.008, 1, L.smooth),
        matLed,
        false
    );
    uvBar.position.set(0, L.bayTopY - 0.095, 0.04);
    animGroup.add(uvBar);

    const doorPivot = markNamedPart(mountPivotAtLocal(
        'door_l_pivot',
        animGroup,
        [-L.bayW * 0.5 + 0.016, L.bayBotY + L.bayH * 0.5, L.wallD * 0.5 + 0.032],
        {
            role: 'hatch_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-105, 0] },
            defaultOpenRatio: openAmount
        }
    ));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const leafW = L.bayW - 0.028;
    const leafH = L.bayH - 0.028;
    const doorFrame = markNamedPart(makeMesh(
        'hatch_door_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(leafW, leafH, 0.034, 0.082, 0.026, 0.008, { omitBack: true })),
        matSteel
    ));
    doorFrame.position.set(leafW * 0.5, 0, 0);
    doorOff.add(doorFrame);

    const doorGasket = makeMesh(
        'hatch_door_gasket',
        makeRecessedPanel(leafW - 0.018, leafH - 0.018, 0.012, 0.042, 0.010, 0.003, { omitBack: true }),
        matDark
    );
    doorGasket.position.set(leafW * 0.5, 0, -0.016);
    doorOff.add(doorGasket);

    const doorGlass = markNamedPart(makeMesh(
        'hatch_door_glass',
        makeRoundedBox(leafW - 0.145, leafH - 0.145, 0.010, 0.004, 1, L.smooth),
        matGlass,
        false
    ));
    doorGlass.position.set(leafW * 0.5, 0, 0.002);
    doorOff.add(doorGlass);

    const rHinge = 0.014;
    const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.088, 8);
    for (const [hi, hy] of [[1, -0.26], [2, 0.26]]) {
        const hinge = makeMesh(`hatch_hinge_${hi}`, hingeGeo, matDark);
        hinge.position.set(0.002, hy, 0.008);
        doorOff.add(hinge);
    }
    hingeGeo.dispose();

    const handleBar = markNamedPart(makeMesh(
        'hatch_handle_bar',
        makeRoundedBox(0.020, 0.22, 0.018, 0.006, 1, L.smooth),
        matSteel
    ));
    handleBar.position.set(leafW - 0.044, 0, 0.046);
    doorOff.add(handleBar);

    for (const [si, sy] of [[1, -0.085], [2, 0.085]]) {
        makeStrutBetween(`hatch_handle_post_${si}`, [leafW - 0.044, sy, 0.012], [leafW - 0.044, sy, 0.046], 0.008, matDark, {
            embed: 0.008, radialSeg: 8, parent: doorOff
        });
    }

    const interlockLed = makeMesh(
        'hatch_interlock_led',
        makeRoundedBox(0.016, 0.056, 0.012, 0.004, 1, L.smooth),
        matLed,
        false
    );
    interlockLed.position.set(leafW - 0.044, 0.21, 0.020);
    doorOff.add(interlockLed);

    // ---- Right Pier: Telemetry Monitor & Interlock Button (+X side) ----
    const consoleX = L.wallW * 0.5 - sidePierW * 0.5;
    const consoleHousing = markNamedPart(makeMesh(
        'telemetry_console_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.22, 0.036, 0.010, 2, L.smooth)),
        matDark
    ));
    consoleHousing.position.set(consoleX, 1.50, L.wallD * 0.5 + 0.014);
    animGroup.add(consoleHousing);

    mountSurfaceDecal('telemetry_screen_decal', consoleHousing, decalScreen, [0.31, 0.165], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    const purgeBase = makeMesh(
        'purge_switch_base',
        makeRoundedBox(0.11, 0.11, 0.026, 0.010, 1, L.smooth),
        matTrim
    );
    purgeBase.position.set(consoleX, 1.24, L.wallD * 0.5 + 0.010);
    animGroup.add(purgeBase);

    const rBtn = 0.026;
    const purgeBtn = makeMesh(
        'purge_switch_button',
        makeLatheProfile([[0, 0], [rBtn, 0], [rBtn, 0.018], [rBtn * 0.85, 0.024], [0, 0.024]], 14),
        matLed,
        false
    );
    purgeBtn.rotation.x = Math.PI * 0.5;
    purgeBtn.position.set(consoleX, 1.24, L.wallD * 0.5 + 0.018);
    animGroup.add(purgeBtn);

    // ---- Left Pier: ISO-5 Placard & Magnehelic Pressure Gauge (-X side) ----
    const leftPierX = -(L.wallW * 0.5 - sidePierW * 0.5);
    mountSurfaceDecal('iso_placard_decal', pierMeshes.r, decalPlacard, [0.24, 0.24], {
        face: '+z',
        offsetUV: [0, 0.16],
        surfaceOffset: 0.0045
    });

    const rGauge = 0.072;
    const gaugeBezel = markNamedPart(makeMesh(
        'pressure_gauge_bezel',
        makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.026], [rGauge * 0.88, 0.032], [0, 0.032]], 18),
        matSteel
    ));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(leftPierX, 1.22, L.wallD * 0.5 - 0.004);
    animGroup.add(gaugeBezel);

    mountSurfaceDecal('pressure_gauge_dial', gaugeBezel, decalGauge, [rGauge * 1.62, rGauge * 1.62], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // ---- Conditional Structure 1: Upper HEPA Laminar Filtration Plenum ----
    if (hasHepaUnit) {
        const hepaH = Math.min(0.46, Math.max(0.28, upperH - 0.18));
        const hepaY = L.bayTopY + upperH * 0.5;
        const hepaFrame = markNamedPart(makeMesh(
            'hepa_plenum_frame',
            bakeConvexEdgeHighlight(makeRecessedPanel(1.38, hepaH, 0.044, 0.048, 0.030, 0.008)),
            matSteel
        ));
        hepaFrame.position.set(0, hepaY, L.wallD * 0.5 + 0.016);
        animGroup.add(hepaFrame);

        const slatCount = 5;
        const slatGeo = makeRoundedBox(1.25, 0.022, 0.024, 0.004, 1, L.smooth);
        const slatSpan = hepaH - 0.14;
        for (let i = 0; i < slatCount; i++) {
            const frac = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
            const slat = makeMesh(`hepa_louver_${i + 1}`, slatGeo, matDark);
            slat.position.set(0, hepaY + frac * slatSpan, L.wallD * 0.5 + 0.024);
            slat.rotation.x = 0.28;
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const hepaStatusStrip = makeMesh(
            'hepa_status_strip',
            makeRoundedBox(1.26, 0.018, 0.014, 0.004, 1, L.smooth),
            matLed,
            false
        );
        hepaStatusStrip.position.set(0, hepaY + hepaH * 0.5 - 0.024, L.wallD * 0.5 + 0.036);
        animGroup.add(hepaStatusStrip);

        const latchGeo = makeRoundedBox(0.034, 0.016, 0.014, 0.003, 1, L.smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const latch = makeMesh(`hepa_latch_${tag}`, latchGeo, matDark);
            latch.position.set(sgn * 0.54, hepaY - hepaH * 0.5 + 0.024, L.wallD * 0.5 + 0.038);
            animGroup.add(latch);
        }
        latchGeo.dispose();
    }

    // ---- Conditional Structure 2: Stainless Crash-Rail & Rear Utility Conduits ----
    if (hasHandrailAndConduit) {
        const crashRail = markNamedPart(makeMesh(
            'corridor_crash_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.092, 0.034, 0.012, 2, L.smooth)),
            matSteel
        ));
        crashRail.position.set(0, L.railY, L.wallD * 0.5 + 0.056);
        animGroup.add(crashRail);

        const railInlay = makeMesh(
            'corridor_rail_bumper',
            makeRoundedBox(1.91, 0.028, 0.012, 0.004, 1, L.smooth),
            matDark
        );
        railInlay.position.set(0, L.railY, L.wallD * 0.5 + 0.072);
        animGroup.add(railInlay);

        for (const [bi, bx] of [[1, -0.78], [2, 0], [3, 0.78]]) {
            makeStrutBetween(`crash_rail_bracket_${bi}`, [bx, L.railY, L.wallD * 0.5 - 0.006], [bx, L.railY, L.wallD * 0.5 + 0.048], 0.014, matDark, {
                embed: 0.010, radialSeg: 8, parent: animGroup
            });
        }

        const rPipe = 0.026;
        const pipeH = L.wallH - L.corniceH - L.kickH - 0.06;
        const pipeGeo = new THREE.CylinderGeometry(rPipe, rPipe, pipeH, 10);
        const clampGeo = makeRoundedBox(0.088, 0.034, 0.044, 0.006, 1, L.smooth);
        for (const [pi, px] of [[1, -0.68], [2, -0.56]]) {
            const pipe = markNamedPart(makeMesh(`rear_utility_conduit_${pi}`, pipeGeo, matSteel));
            pipe.position.set(px, L.kickH + 0.03 + pipeH * 0.5, -(L.wallD * 0.5 + 0.048));
            animGroup.add(pipe);
        }
        for (const [ci, cy] of [[1, 0.72], [2, 1.56], [3, 2.24]]) {
            const pClamp = makeMesh(`rear_conduit_clamp_${ci}`, clampGeo, matDark);
            pClamp.position.set(-0.62, cy, -(L.wallD * 0.5 + 0.022));
            animGroup.add(pClamp);
        }
        pipeGeo.dispose();
        clampGeo.dispose();
    }

    // ---- Rear (-Z) Service Chase & Top (+Y) Ceiling Duct Detail ----
    const rearServiceDoor = markNamedPart(makeMesh(
        'rear_service_panel',
        makeRecessedPanel(0.76, 0.86, 0.024, 0.042, 0.014, 0.006),
        matTrim
    ));
    rearServiceDoor.rotation.y = Math.PI;
    rearServiceDoor.position.set(0.32, 1.38, -(L.wallD * 0.5 + 0.010));
    animGroup.add(rearServiceDoor);

    const rearRaceway = makeMesh(
        'rear_cable_raceway',
        makeRoundedBox(1.94, 0.074, 0.034, 0.006, 1, L.smooth),
        matDark
    );
    rearRaceway.position.set(0, 0.56, -(L.wallD * 0.5 + 0.014));
    animGroup.add(rearRaceway);

    const topDuctCollar = markNamedPart(makeMesh(
        'top_hepa_duct_collar',
        makeRecessedPanel(0.68, 0.22, 0.038, 0.036, 0.026, 0.006, { upAxis: '+y' }),
        matSteel
    ));
    topDuctCollar.position.set(0, L.wallH + 0.012, 0);
    animGroup.add(topDuctCollar);

    // ---- Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('interior_socket', animGroup, [0, L.bayBotY + 0.16, 0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [leftPierX, 1.66, L.wallD * 0.5 + 0.015], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_hatch_door', type: 'box', parentNode: doorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}