// Asset: pressure_airlock_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pressure_airlock_door',
    name: 'Pressure Airlock Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_airlock', 'pressure_seal', 'tiling_wall'],
    sceneTags: ['scifi', 'airlock', 'pressure', 'door', 'bulkhead', 'modular', 'industrial', 'corridor'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_hazard', 'deep_sea_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasOverheadBeacon: { type: 'boolean', group: 'structure', default: true },
        hasViewportWindow: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Airlock Closed',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hasOverheadBeacon: true, hasViewportWindow: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Sealed Bulkhead',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, hasOverheadBeacon: false, hasViewportWindow: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Hazard Airlock',
            values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', wallHeight: 3.4, hasOverheadBeacon: true, hasViewportWindow: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lockdown Airlock',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', wallHeight: 3.0, hasOverheadBeacon: true, hasViewportWindow: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Deep-Sea Pressure Hatch',
            values: { colorway: 'deep_sea_navy', accentColor: '#FF9E2C', wallHeight: 3.2, hasOverheadBeacon: false, hasViewportWindow: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['airlock_corridor_wall', 'bulkhead_corner_junction', 'pressurized_observation_window', 'airlock_decontamination_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_hazard', 'deep_sea_navy'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasOverheadBeacon = options.hasOverheadBeacon !== undefined ? Boolean(options.hasOverheadBeacon) : true;
    const hasViewportWindow = options.hasViewportWindow !== undefined ? Boolean(options.hasViewportWindow) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasOverheadBeacon, hasViewportWindow, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: {
            hull: '#D4DCE4', trim: '#46505C', door: '#BCC6D2', gasket: '#2B3038',
            metal: '#A6B4C2', wheel: '#D9534F', stripe: '#F0A830', glass: '#8FD3F4', glow: '#00E5FF'
        },
        industrial_hazard: {
            hull: '#7A838E', trim: '#3B424B', door: '#68727E', gasket: '#262A30',
            metal: '#B4BCC6', wheel: '#E09A2B', stripe: '#E8A828', glass: '#9AC8D8', glow: '#FF9E2C'
        },
        deep_sea_navy: {
            hull: '#4A627A', trim: '#2E3B4A', door: '#3E556C', gasket: '#222830',
            metal: '#C8A252', wheel: '#D4A24C', stripe: '#E5B44A', glass: '#7CC6DF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.24,
        doorW: 1.12,
        doorH: 2.04,
        sidePierW: 0.44,
        thresholdH: 0.09,
        leafW: 1.04,
        leafH: 1.94,
        leafD: 0.095,
        rWheel: 0.19,
        rPort: 0.21,
        rPipe: 0.028,
        rGauge: 0.082,
        rBeacon: 0.056,
        rHinge: 0.036,
        smooth: roleProfile.smoothness || 2.4
    });

    const matHull = makeMat('mat_airlock_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.72, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_airlock_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.28,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_airlock_door', 'primary_surface', {
        color: pal.door, roughness: 0.62, metalness: 0.16,
        microTexture: true, microKind: 'panel_lines'
    });
    const matGasket = makeMat('mat_airlock_gasket', 'secondary_trim', {
        color: pal.gasket, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_airlock_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWheel = makeMat('mat_airlock_wheel', 'cloth_accent', {
        color: pal.wheel, roughness: 0.36, metalness: 0.24
    });
    const matStripe = makeMat('mat_airlock_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.56, metalness: 0.12
    });
    const matGlass = makeMat('mat_airlock_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_airlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('decal_airlock_sign', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B33';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#E8A828';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E8A828';
        for (let i = 0; i < 6; i++) {
            const x = 22 + i * 24;
            ctx.beginPath();
            ctx.moveTo(x, h - 42);
            ctx.lineTo(x + 14, h - 42);
            ctx.lineTo(x + 6, h - 18);
            ctx.lineTo(x - 8, h - 18);
            ctx.closePath();
            ctx.fill();
        }
        for (let i = 0; i < 6; i++) {
            const x = w - 156 + i * 24;
            ctx.beginPath();
            ctx.moveTo(x, h - 42);
            ctx.lineTo(x + 14, h - 42);
            ctx.lineTo(x + 6, h - 18);
            ctx.lineTo(x - 8, h - 18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRLOCK 04', w * 0.5, h * 0.38, w - 56);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('PRESSURE SEALED', w * 0.5, h * 0.68, w - 120);
    }, { width: 512, height: 192, roughness: 0.45, metalness: 0.08 });

    const matKeypadDecal = makeCanvasDecal('decal_keypad_ui', (ctx, w, h) => {
        ctx.fillStyle = '#18222C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4B6378';
        ctx.lineWidth = 8;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#0B2F3A';
        ctx.fillRect(20, 22, w - 40, 88);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('101.3 kPa', w * 0.5, 56, w - 56);
        ctx.fillStyle = '#3FB950';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('SEAL NOMINAL', w * 0.5, 92, w - 56);
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 3; col++) {
                const bx = 26 + col * 72;
                const by = 136 + row * 68;
                ctx.fillStyle = '#2F3D4B';
                ctx.fillRect(bx, by, 58, 52);
                ctx.strokeStyle = '#6B8296';
                ctx.lineWidth = 3;
                ctx.strokeRect(bx, by, 58, 52);
                ctx.fillStyle = '#DCE6F0';
                ctx.font = 'bold 26px monospace';
                ctx.fillText(String(row * 3 + col + 1), bx + 29, by + 28, 44);
            }
        }
        ctx.fillStyle = '#E8A828';
        ctx.fillRect(26, 342, w - 52, 24);
    }, {
        width: 256, height: 384, transparent: false, roughness: 0.18, metalness: 0.06,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('decal_gauge_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#F4F1E8';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2C343E';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 8 ? '#D93B3B' : '#2C343E';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * (r * 0.72), cy + Math.sin(ang) * (r * 0.72));
            ctx.lineTo(cx + Math.cos(ang) * (r * 0.90), cy + Math.sin(ang) * (r * 0.90));
            ctx.stroke();
        }
        ctx.strokeStyle = '#D93B3B';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.44);
        ctx.stroke();
        ctx.fillStyle = '#2C343E';
        ctx.beginPath();
        ctx.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.54, r);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airlock_hull) matByName.mat_airlock_hull.color.set(p.hull);
        if (matByName.mat_airlock_trim) matByName.mat_airlock_trim.color.set(p.trim);
        if (matByName.mat_airlock_door) matByName.mat_airlock_door.color.set(p.door);
        if (matByName.mat_airlock_gasket) matByName.mat_airlock_gasket.color.set(p.gasket);
        if (matByName.mat_airlock_metal) matByName.mat_airlock_metal.color.set(p.metal);
        if (matByName.mat_airlock_wheel) matByName.mat_airlock_wheel.color.set(p.wheel);
        if (matByName.mat_airlock_stripe) matByName.mat_airlock_stripe.color.set(p.stripe);
        if (matByName.mat_airlock_glass) matByName.mat_airlock_glass.color.set(p.glass);
        if (matByName.mat_airlock_glow) {
            matByName.mat_airlock_glow.color.set(g);
            setDayEmissive(matByName.mat_airlock_glow, g, 0.32);
            setNightEmissive(matByName.mat_airlock_glow, g, 1.50);
        }
        if (matByName.decal_keypad_ui) {
            setDayEmissive(matByName.decal_keypad_ui, g, 0.22);
            setNightEmissive(matByName.decal_keypad_ui, g, 0.85);
        }
    });

    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.wallD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.014, 2, L.smooth);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.doorH + 0.10, L.wallD + 0.056, 0.014, 2, L.smooth));
    const rearRibGeo = makeRoundedBox(0.08, pierH - L.dadoH - 0.16, 0.045, 0.008, 1, L.smooth);

    const frameMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`bulkhead_pier_${tag}`, pierGeo, matHull));
        pier.position.set(px, pierH * 0.5, 0);
        animGroup.add(pier);
        frameMeshes.push(pier);

        const dado = makeMesh(`bulkhead_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(px, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const bumper = makeMesh(`bulkhead_bumper_${tag}`, makeRoundedBox(L.sidePierW - 0.036, 0.06, L.wallD + 0.068, 0.008, 1, L.smooth), matStripe);
        bumper.position.set(px, 0.11, 0);
        animGroup.add(bumper);

        const jamb = markNamedPart(makeMesh(`airlock_jamb_${tag}`, jambGeo, matTrim));
        jamb.position.set(sgn * (L.doorW * 0.5 + 0.055), (L.doorH + 0.10) * 0.5, 0);
        animGroup.add(jamb);

        const rearRib = makeMesh(`rear_bulkhead_rib_${tag}`, rearRibGeo, matTrim);
        rearRib.position.set(px + sgn * 0.04, L.dadoH + (pierH - L.dadoH - 0.16) * 0.5 + 0.04, -L.wallD * 0.5 - 0.014);
        animGroup.add(rearRib);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    rearRibGeo.dispose();

    const headerH = L.wallH - L.corniceH - L.doorH;
    const headerMesh = markNamedPart(makeMesh('bulkhead_header', makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }), matHull));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);
    frameMeshes.push(headerMesh);

    const lintelBar = markNamedPart(makeMesh('airlock_lintel_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.22, 0.11, L.wallD + 0.064, 0.014, 2, L.smooth)), matTrim));
    lintelBar.position.set(0, L.doorH + 0.055, 0);
    animGroup.add(lintelBar);

    const signPlate = markNamedPart(makeMesh('airlock_sign_plate', makeRoundedBox(0.76, 0.26, 0.032, 0.008, 1, L.smooth), matTrim));
    signPlate.position.set(0, L.doorH + Math.min(headerH * 0.56, 0.34), L.wallD * 0.5 + 0.012);
    animGroup.add(signPlate);
    mountSurfaceDecal('airlock_sign_decal', signPlate, matSignDecal, [0.70, 0.22], { face: '+z', surfaceOffset: 0.0045 });

    const cornice = markNamedPart(makeMesh('bulkhead_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    frameMeshes.push(cornice);

    const topRibGeo = makeRoundedBox(0.18, 0.032, L.wallD - 0.02, 0.006, 1, L.smooth);
    for (const rx of [-0.66, -0.22, 0.22, 0.66]) {
        const topRib = makeMesh(`cornice_louver_${rx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(rx) * 100)}`, topRibGeo, matMetal);
        topRib.position.set(rx, L.wallH + 0.008, 0);
        animGroup.add(topRib);
    }
    topRibGeo.dispose();

    const rearLightBar = makeMesh('rear_status_strip', makeRoundedBox(0.68, 0.042, 0.026, 0.006, 1, L.smooth), matGlow, false);
    rearLightBar.position.set(0, L.wallH - L.corniceH * 0.5, -(L.wallD + 0.068) * 0.5 - 0.006);
    animGroup.add(rearLightBar);

    const rearMaintPanel = markNamedPart(makeMesh('rear_maintenance_hatch', makeRecessedPanel(0.64, 0.28, 0.045, 0.036, 0.024, 0.006, { upAxis: '-z' }), matTrim));
    rearMaintPanel.position.set(0, L.doorH + Math.min(headerH * 0.56, 0.34), -L.wallD * 0.5 - 0.014);
    animGroup.add(rearMaintPanel);

    const thresholdSill = markNamedPart(makeMesh('airlock_threshold_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.012, L.thresholdH, L.wallD + 0.072, 0.012, 2, L.smooth)), matTrim));
    thresholdSill.position.set(0, L.thresholdH * 0.5, 0);
    animGroup.add(thresholdSill);

    const thresholdStripe = makeMesh('threshold_hazard_strip', makeRoundedBox(L.doorW - 0.08, 0.024, 0.042, 0.005, 1, L.smooth), matStripe);
    thresholdStripe.position.set(0, L.thresholdH + 0.002, (L.wallD + 0.072) * 0.5 - 0.022);
    animGroup.add(thresholdStripe);

    const vestibule = markNamedPart(makeMesh('airlock_vestibule', makeRecessedPanel(L.doorW - 0.018, L.doorH - L.thresholdH, 0.24, 0.065, 0.20, 0.010), matTrim));
    vestibule.position.set(0, L.thresholdH + (L.doorH - L.thresholdH) * 0.5, -0.04);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    const innerGuideStrip = makeMesh('vestibule_guide_strip', makeRoundedBox(0.036, L.doorH - L.thresholdH - 0.26, 0.022, 0.004, 1, L.smooth), matGlow, false);
    innerGuideStrip.position.set(L.doorW * 0.5 - 0.085, L.thresholdH + (L.doorH - L.thresholdH) * 0.5, 0.02);
    animGroup.add(innerGuideStrip);

    const gasketPts = [
        [-L.doorW * 0.5 + 0.035, L.thresholdH + 0.02],
        [L.doorW * 0.5 - 0.035, L.thresholdH + 0.02],
        [L.doorW * 0.5 - 0.035, L.doorH - 0.02],
        [-L.doorW * 0.5 + 0.035, L.doorH - 0.02]
    ];
    const gasketHole = [
        [-L.doorW * 0.5 + 0.085, L.thresholdH + 0.07],
        [L.doorW * 0.5 - 0.085, L.thresholdH + 0.07],
        [L.doorW * 0.5 - 0.085, L.doorH - 0.07],
        [-L.doorW * 0.5 + 0.085, L.doorH - 0.07]
    ];
    const gasketGeo = makeBeveledExtrude(gasketPts, 0.036, 0.006, { axis: 'z', cornerRadius: 0.04, holes: [gasketHole] });
    const gasketSeal = markNamedPart(makeMesh('airlock_gasket_seal', gasketGeo, matGasket));
    gasketSeal.position.set(0, 0, L.wallD * 0.5 - 0.008);
    animGroup.add(gasketSeal);
    gasketGeo.dispose();

    const consoleHousing = markNamedPart(makeMesh('keypad_console_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.38, 0.095, 0.016, 2, L.smooth)), matTrim));
    consoleHousing.position.set(0.78, 1.32, L.wallD * 0.5 + 0.038);
    animGroup.add(consoleHousing);
    mountSurfaceDecal('keypad_screen_decal', consoleHousing, matKeypadDecal, [0.18, 0.29], { face: '+z', surfaceOffset: 0.0045 });

    const consoleConduit = makeStrutBetween('keypad_conduit', [0.78, 1.14, L.wallD * 0.5 + 0.025], [0.78, 0.44, L.wallD * 0.5 + 0.025], 0.018, matMetal, { embed: 0.02, parent: animGroup });
    consoleConduit.name = 'keypad_conduit';

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5 + 0.035, L.thresholdH, L.wallD * 0.5 + 0.028], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafCenterX = L.leafW * 0.5;
    const leafCenterY = L.leafH * 0.5;
    const leafPts = [
        [-L.leafW * 0.5 + 0.09, -L.leafH * 0.5],
        [L.leafW * 0.5 - 0.09, -L.leafH * 0.5],
        [L.leafW * 0.5, -L.leafH * 0.5 + 0.09],
        [L.leafW * 0.5, L.leafH * 0.5 - 0.09],
        [L.leafW * 0.5 - 0.09, L.leafH * 0.5],
        [-L.leafW * 0.5 + 0.09, L.leafH * 0.5],
        [-L.leafW * 0.5, L.leafH * 0.5 - 0.09],
        [-L.leafW * 0.5, -L.leafH * 0.5 + 0.09]
    ];
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPts, L.leafD, 0.016, { axis: 'z', cornerRadius: 0.025, bevelSegments: 2 }));
    const doorLeaf = markNamedPart(makeMesh('airlock_door_leaf', leafGeo, matDoor));
    doorLeaf.position.set(leafCenterX, leafCenterY, 0);
    doorOff.add(doorLeaf);
    leafGeo.dispose();

    const lowerRecess = makeMesh('door_lower_recess', makeRecessedPanel(L.leafW * 0.72, 0.50, 0.036, 0.045, 0.022, 0.008), matTrim);
    lowerRecess.position.set(leafCenterX, 0.44, L.leafD * 0.5 + 0.006);
    doorOff.add(lowerRecess);

    const rearDoorPlate = makeMesh('door_rear_pressure_plate', makeRoundedBox(L.leafW * 0.78, L.leafH * 0.80, 0.026, 0.012, 1, L.smooth), matTrim);
    rearDoorPlate.position.set(leafCenterX, leafCenterY, -L.leafD * 0.5 - 0.006);
    doorOff.add(rearDoorPlate);

    const doorBoltGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.024, lodSeg(6, 6));
    doorBoltGeo.rotateX(Math.PI * 0.5);
    for (const [bx, by] of [[0.14, 0.22], [L.leafW - 0.14, 0.22], [0.14, L.leafH - 0.22], [L.leafW - 0.14, L.leafH - 0.22], [0.14, leafCenterY], [L.leafW - 0.14, leafCenterY]]) {
        const bolt = makeMesh(`door_bolt_${Math.round(bx * 100)}_${Math.round(by * 100)}`, doorBoltGeo, matMetal);
        bolt.position.set(bx, by, L.leafD * 0.5 + 0.010);
        doorOff.add(bolt);
    }
    doorBoltGeo.dispose();

    const hingeCylGeo = makeLatheProfile([[0, -0.09], [L.rHinge, -0.09], [L.rHinge, 0.09], [0, 0.09]], lodSeg(12, 8));
    const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.095, 0.044, 0.010, 1, L.smooth));
    for (const [hi, hy] of [[1, 0.42], [2, L.leafH - 0.42]]) {
        const knuckle = markNamedPart(makeMesh(`door_hinge_knuckle_${hi}`, hingeCylGeo, matMetal));
        knuckle.position.set(0, hy, 0.016);
        doorOff.add(knuckle);

        const strap = makeMesh(`door_hinge_strap_${hi}`, hingeStrapGeo, matTrim);
        strap.position.set(0.085, hy, L.leafD * 0.5 + 0.012);
        doorOff.add(strap);

        const wallMount = makeMesh(`frame_hinge_bracket_${hi}`, makeRoundedBox(0.11, 0.12, 0.075, 0.010, 1, L.smooth), matTrim);
        wallMount.position.set(-L.doorW * 0.5 - 0.015, L.thresholdH + hy, L.wallD * 0.5 + 0.025);
        animGroup.add(wallMount);
    }
    hingeCylGeo.dispose();
    hingeStrapGeo.dispose();

    const lockPinGeo = makeRoundedBox(0.085, 0.056, 0.042, 0.008, 1, L.smooth);
    for (const [li, ly] of [[1, 0.56], [2, L.leafH - 0.56]]) {
        const pin = makeMesh(`door_dog_latch_${li}`, lockPinGeo, matMetal);
        pin.position.set(L.leafW - 0.025, ly, 0);
        doorOff.add(pin);
    }
    lockPinGeo.dispose();

    const wheelY = hasViewportWindow ? 0.94 : 1.02;
    const lockWheelPivot = markNamedPart(mountPivotAtLocal('lock_wheel_pivot', doorOff, [leafCenterX, wheelY, L.leafD * 0.5 + 0.078], {
        role: 'lock_wheel_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, defaultOpenRatio: openAmount
    }));
    const wheelOff = makeOffsetGroup(lockWheelPivot, 'lock_wheel_offset', { rot: [0, 0, -openAmount * Math.PI * 1.5] });

    const wheelHubGeo = makeLatheProfile([
        [0, -0.078], [0.058, -0.078], [0.062, -0.02], [0.048, 0.028], [0.032, 0.042], [0, 0.042]
    ], lodSeg(14, 10));
    wheelHubGeo.rotateX(Math.PI * 0.5);
    const wheelHub = markNamedPart(makeMesh('lock_wheel_hub', wheelHubGeo, matMetal));
    wheelOff.add(wheelHub);
    wheelHubGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.024, lodSeg(10, 8), lodSeg(24, 14));
    const wheelRim = markNamedPart(makeMesh('lock_wheel_rim', wheelRimGeo, matWheel));
    wheelOff.add(wheelRim);
    wheelRimGeo.dispose();

    for (let si = 0; si < 4; si++) {
        const ang = (si * Math.PI) * 0.5 + Math.PI * 0.25;
        const sx = Math.cos(ang) * L.rWheel;
        const sy = Math.sin(ang) * L.rWheel;
        makeStrutBetween(`lock_wheel_spoke_${si + 1}`, [0, 0, 0], [sx, sy, 0], 0.016, matWheel, { embed: 0.018, parent: wheelOff });
    }

    if (hasViewportWindow) {
        const portY = 1.46;
        const bezelGeo = new THREE.TorusGeometry(L.rPort, 0.036, lodSeg(10, 8), lodSeg(24, 14));
        const portBezel = markNamedPart(makeMesh('viewport_bezel', bezelGeo, matTrim));
        portBezel.position.set(leafCenterX, portY, L.leafD * 0.5 + 0.018);
        doorOff.add(portBezel);
        bezelGeo.dispose();

        const portRingGeo = new THREE.TorusGeometry(L.rPort - 0.032, 0.012, lodSeg(8, 6), lodSeg(20, 12));
        const portGasket = makeMesh('viewport_gasket', portRingGeo, matGasket);
        portGasket.position.set(leafCenterX, portY, L.leafD * 0.5 + 0.026);
        doorOff.add(portGasket);
        portRingGeo.dispose();

        const glassGeo = new THREE.CylinderGeometry(L.rPort - 0.024, L.rPort - 0.024, 0.024, lodSeg(20, 12));
        glassGeo.rotateX(Math.PI * 0.5);
        const portGlass = markNamedPart(makeMesh('viewport_glass', glassGeo, matGlass, false));
        portGlass.position.set(leafCenterX, portY, L.leafD * 0.5 + 0.014);
        doorOff.add(portGlass);
        glassGeo.dispose();

        const barGeo = makeRoundedBox(L.rPort * 1.66, 0.018, 0.018, 0.004, 1, L.smooth);
        const portBarH = makeMesh('viewport_guard_h', barGeo, matMetal);
        portBarH.position.set(leafCenterX, portY, L.leafD * 0.5 + 0.036);
        doorOff.add(portBarH);
        barGeo.dispose();
    }

    if (hasOverheadBeacon) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.62;
            const by = L.wallH - L.corniceH * 0.5;
            const bz = (L.wallD + 0.068) * 0.5 + 0.032;

            const baseGeo = makeLatheProfile([[0, -0.03], [L.rBeacon * 1.18, -0.03], [L.rBeacon * 1.05, 0.024], [0, 0.024]], lodSeg(12, 8));
            baseGeo.rotateX(Math.PI * 0.5);
            const beaconBase = markNamedPart(makeMesh(`beacon_housing_${tag}`, baseGeo, matMetal));
            beaconBase.position.set(bx, by, bz);
            animGroup.add(beaconBase);
            baseGeo.dispose();

            const lensGeo = makeLatheProfile([[0, 0], [L.rBeacon * 0.86, 0], [L.rBeacon * 0.82, 0.042], [L.rBeacon * 0.45, 0.068], [0, 0.074]], lodSeg(12, 8));
            lensGeo.rotateX(Math.PI * 0.5);
            const beaconLens = markNamedPart(makeMesh(`beacon_lens_${tag}`, lensGeo, matGlow, false));
            beaconLens.position.set(bx, by, bz + 0.018);
            animGroup.add(beaconLens);
            lensGeo.dispose();
        }

        const pipePts = [
            [-0.78, L.dadoH - 0.02, L.wallD * 0.5 + 0.032],
            [-0.78, L.wallH - L.corniceH - 0.14, L.wallD * 0.5 + 0.032],
            [-0.70, L.wallH - L.corniceH - 0.04, L.wallD * 0.5 + 0.032],
            [-0.62, L.wallH - L.corniceH * 0.5, L.wallD * 0.5 + 0.032]
        ];
        const pipeGeo = makeTaperedTube(pipePts, L.rPipe, lodSeg(18, 12), lodSeg(10, 8), { capEnds: true });
        const pressurePipe = markNamedPart(makeMesh('pressure_conduit_pipe', pipeGeo, matMetal));
        animGroup.add(pressurePipe);
        pipeGeo.dispose();

        const gaugeBodyGeo = makeLatheProfile([[0, -0.032], [L.rGauge, -0.032], [L.rGauge, 0.028], [L.rGauge * 0.86, 0.034], [0, 0.034]], lodSeg(16, 10));
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('pressure_gauge_body', gaugeBodyGeo, matMetal));
        gaugeBody.position.set(-0.78, 1.48, L.wallD * 0.5 + 0.056);
        animGroup.add(gaugeBody);
        gaugeBodyGeo.dispose();

        mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        const topManifold = makeStrutBetween('top_pressure_manifold', [-0.74, L.wallH + 0.035, -0.04], [0.74, L.wallH + 0.035, -0.04], 0.026, matMetal, { embed: 0.015, parent: animGroup });
        topManifold.name = 'top_pressure_manifold';
        for (const sx of [-0.52, 0.52]) {
            makeStrutBetween(`top_manifold_clamp_${sx > 0 ? 'l' : 'r'}`, [sx, L.wallH - 0.015, -0.04], [sx, L.wallH + 0.042, -0.04], 0.022, matTrim, { embed: 0.01, parent: animGroup });
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(frameMeshes, { name: 'col_airlock_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorLeaf, { name: 'col_airlock_door', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}