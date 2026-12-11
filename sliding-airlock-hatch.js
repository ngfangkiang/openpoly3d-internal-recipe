// Asset: sliding_airlock_hatch | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m modular sci-fi bi-parting sliding airlock bulkhead with recessed wall pockets & dual prismatic door rigs.
export const meta = {
    id: 'sliding_airlock_hatch',
    name: 'Sliding Airlock Hatch',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_airlock', 'tiling_wall'],
    sceneTags: ['scifi', 'airlock', 'hatch', 'bulkhead', 'sliding_door', 'modular', 'corridor', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'industrial_slate', 'mars_outpost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasControlKeypad: { type: 'boolean', group: 'structure', default: true },
        hasOverheadVent: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Orbital Airlock Sealed', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hasControlKeypad: true, hasOverheadVent: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, hasControlKeypad: false, hasOverheadVent: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Industrial Open', values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 3.4, hasControlKeypad: true, hasOverheadVent: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Alert Cycle', values: { colorway: 'industrial_slate', accentColor: '#FF9E2C', wallHeight: 3.0, hasControlKeypad: true, hasOverheadVent: false, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Mars Outpost Hatch', values: { colorway: 'mars_outpost', accentColor: '#00E5FF', wallHeight: 3.2, hasControlKeypad: false, hasOverheadVent: true, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['scifi_corridor_wall', 'industrial_cargo_crate', 'biometric_security_terminal', 'orbital_maintenance_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'industrial_slate', 'mars_outpost'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasControlKeypad = options.hasControlKeypad !== undefined ? Boolean(options.hasControlKeypad) : true;
    const hasOverheadVent = options.hasOverheadVent !== undefined ? Boolean(options.hasOverheadVent) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasControlKeypad, hasOverheadVent, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: {
            bulkhead: '#D8DFE8', door: '#BCC7D4', frame: '#3C4450',
            hardware: '#9AA8B8', hazard: '#E09A2B', glass: '#8FD3F4', glow: '#00E5FF'
        },
        industrial_slate: {
            bulkhead: '#586270', door: '#454E5A', frame: '#2C323B',
            hardware: '#8B98A8', hazard: '#D98E24', glass: '#7BC4E6', glow: '#FF9E2C'
        },
        mars_outpost: {
            bulkhead: '#C9B39B', door: '#A36B4C', frame: '#3E3632',
            hardware: '#8E8882', hazard: '#D65A31', glass: '#82C8E5', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        sillH: 0.06,
        corniceH: 0.22,
        doorW: 1.04,
        doorH: 2.08,
        leafW: 0.52,
        leafH: 2.01,
        leafD: 0.088,
        pocketClearZ: 0.056,
        endPostW: 0.036,
        maxSlide: 0.43,
        dadoH: 0.38
    });

    const headerH = L.wallH - L.corniceH - L.doorH;
    const cheekW = L.wallW * 0.5 - L.doorW * 0.5 - L.endPostW;
    const cheekD = L.wallD * 0.5 - L.pocketClearZ;
    const cheekX = L.doorW * 0.5 + cheekW * 0.5;
    const cheekZ = L.pocketClearZ + cheekD * 0.5;
    const pierH = L.doorH - L.sillH;
    const pierMidY = L.sillH + pierH * 0.5;

    const matBulkhead = makeMat('mat_airlock_bulkhead', 'primary_surface', {
        color: pal.bulkhead, roughness: 0.72, metalness: 0.08,
        microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_airlock_door', 'primary_surface', {
        color: pal.door, roughness: 0.58, metalness: 0.14,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_airlock_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.84, metalness: 0.06,
        microTexture: true, microKind: 'rubber', aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_airlock_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_airlock_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.10, aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_airlock_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_airlock_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalHeader = makeCanvasDecal('decal_airlock_header', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#222831';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E09A2B';
        const stripeW = 28;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + 26, h - 22);
            ctx.lineTo(sx + 26, h - 22);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EAF2FA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AIRLOCK 04 // SEAL', w * 0.5, h * 0.40, w - 36);
    }, { width: 512, height: 128, roughness: 0.48, metalness: 0.08 });

    const decalDoorStencil = makeCanvasDecal('decal_door_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E09A2B';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#262D37';
        ctx.fillRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#E09A2B';
        ctx.fillRect(22, h - 54, w - 44, 32);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRESSURE', w * 0.5, h * 0.36, w - 64);
        ctx.fillStyle = '#1B2028';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('AUTO-HATCH', w * 0.5, h - 38, w - 64);
    }, { width: 256, height: 192, roughness: 0.50, metalness: 0.06 });

    const decalKeypad = makeCanvasDecal('decal_keypad_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D1824';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(16, 16, w - 32, 36);
        ctx.fillStyle = '#081018';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 READY', w * 0.5, 34, w - 44);
        for (let r = 0; r < 3; r++) {
            for (let c = 0; c < 3; c++) {
                ctx.fillStyle = (r === 2 && c === 2) ? '#FF9E2C' : '#244A66';
                ctx.fillRect(24 + c * 74, 72 + r * 54, 60, 40);
            }
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_airlock_bulkhead) matByName.mat_airlock_bulkhead.color.set(p.bulkhead);
        if (matByName.mat_airlock_door) matByName.mat_airlock_door.color.set(p.door);
        if (matByName.mat_airlock_frame) matByName.mat_airlock_frame.color.set(p.frame);
        if (matByName.mat_airlock_hardware) matByName.mat_airlock_hardware.color.set(p.hardware);
        if (matByName.mat_airlock_hazard) matByName.mat_airlock_hazard.color.set(p.hazard);
        if (matByName.mat_airlock_glass) matByName.mat_airlock_glass.color.set(p.glass);
        if (matByName.mat_airlock_glow) {
            matByName.mat_airlock_glow.color.set(g);
            setDayEmissive(matByName.mat_airlock_glow, g, 0.45);
            setNightEmissive(matByName.mat_airlock_glow, g, 1.65);
        }
        if (matByName.decal_keypad_ui) {
            setDayEmissive(matByName.decal_keypad_ui, g, 0.32);
            setNightEmissive(matByName.decal_keypad_ui, g, 1.15);
        }
    });

    // 1. Floor Sill & Threshold Track (flush 2.000m mating width)
    const sillMesh = markNamedPart(makeMesh(
        'airlock_sill',
        makeRoundedBox(L.wallW, L.sillH, L.wallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matFrame
    ));
    sillMesh.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sillMesh);

    const trackRail = makeMesh('sill_slide_track', makeRoundedBox(L.wallW - 0.08, 0.016, 0.044, 0.004, 1, 2.4), matHardware);
    trackRail.position.set(0, L.sillH + 0.004, 0);
    animGroup.add(trackRail);

    const rampGeo = makeBeveledExtrude([[-0.50, 0.0], [0.50, 0.0], [0.46, 0.052], [-0.46, 0.052]], 0.042, 0.005, { axis: 'z', cornerRadius: 0.006 });
    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'front' : 'back';
        const ramp = makeMesh(`sill_ramp_${zTag}`, rampGeo, matHardware);
        ramp.position.set(0, 0.002, zSgn * (L.wallD * 0.5 + 0.016));
        animGroup.add(ramp);
    }
    rampGeo.dispose();

    // 2. Side Bulkhead Piers (hollow sliding pockets + solid flush x=±1.0 end-posts)
    const cheekGeo = makeRoundedBox(cheekW, pierH, cheekD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const endPostGeo = makeRoundedBox(L.endPostW, pierH, L.wallD, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(cheekW - 0.03, L.dadoH, 0.022, 0.006, 1, 2.5);
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, pierH - 0.01, 0.036, 0.008, 1, 2.5));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.20, 0], [0, -0.20]], 0.042, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    const ribGeo = makeRoundedBox(cheekW - 0.06, 0.048, 0.024, 0.008, 1, 2.4);

    for (const xSgn of [-1, 1]) {
        const xTag = xSgn > 0 ? 'l' : 'r';
        const endPost = markNamedPart(makeMesh(`bulkhead_endpost_${xTag}`, endPostGeo, matFrame));
        endPost.position.set(xSgn * (L.wallW * 0.5 - L.endPostW * 0.5), pierMidY, 0);
        animGroup.add(endPost);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'back';
            const cheek = markNamedPart(makeMesh(`bulkhead_cheek_${xTag}_${zTag}`, cheekGeo, matBulkhead));
            cheek.position.set(xSgn * cheekX, pierMidY, zSgn * cheekZ);
            animGroup.add(cheek);

            const dado = makeMesh(`bulkhead_dado_${xTag}_${zTag}`, dadoGeo, matFrame);
            dado.position.set(xSgn * cheekX, L.sillH + L.dadoH * 0.5, zSgn * (L.wallD * 0.5 + 0.008));
            animGroup.add(dado);

            const jamb = makeMesh(`doorway_jamb_${xTag}_${zTag}`, jambGeo, matFrame);
            jamb.position.set(xSgn * (L.doorW * 0.5 + 0.026), pierMidY, zSgn * (L.wallD * 0.5 + 0.014));
            animGroup.add(jamb);

            const gusset = makeMesh(`doorway_chamfer_${xTag}_${zTag}`, gussetGeo, matHazard);
            gusset.position.set(xSgn * (L.doorW * 0.5 + 0.012), L.doorH + 0.008, zSgn * (L.wallD * 0.5 + 0.018));
            if (xSgn > 0) gusset.rotation.y = Math.PI;
            animGroup.add(gusset);

            const midRib = makeMesh(`bulkhead_rib_${xTag}_${zTag}`, ribGeo, matHardware);
            midRib.position.set(xSgn * cheekX, L.sillH + 0.88, zSgn * (L.wallD * 0.5 + 0.010));
            animGroup.add(midRib);
        }
    }
    cheekGeo.dispose();
    endPostGeo.dispose();
    dadoGeo.dispose();
    jambGeo.dispose();
    gussetGeo.dispose();
    ribGeo.dispose();

    // 3. Overhead Header, Lintel Track & Stepped Cornice (flush 2.000m width)
    const headerMesh = markNamedPart(makeMesh(
        'bulkhead_header',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matBulkhead
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBar = makeMesh('doorway_lintel_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.14, 0.068, L.wallD + 0.044, 0.010, 1, 2.5)), matFrame);
    lintelBar.position.set(0, L.doorH + 0.034, 0);
    animGroup.add(lintelBar);

    const corniceMesh = markNamedPart(makeMesh(
        'bulkhead_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.048, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matFrame
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    const topConduit = makeMesh('cornice_top_conduit', makeRoundedBox(L.wallW - 0.06, 0.036, 0.064, 0.008, 1, 2.4), matHardware);
    topConduit.position.set(0, L.wallH - L.corniceH - 0.018, L.wallD * 0.5 + 0.014);
    animGroup.add(topConduit);

    mountSurfaceDecal('header_sign_front', headerMesh, decalHeader, [0.76, 0.19], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -headerH * 0.18], parent: animGroup
    });

    // 4. Optional Overhead Air-Scrubber Vent & Hydraulic Rail Actuators
    if (hasOverheadVent) {
        const ventW = 0.66;
        const ventH = Math.min(0.24, Math.max(0.16, headerH * 0.42));
        const ventY = L.doorH + headerH * 0.62;
        const ventGeo = makeRecessedPanel(ventW, ventH, 0.042, 0.032, 0.028, 0.006);
        const slatGeo = makeRoundedBox(ventW - 0.08, 0.016, 0.022, 0.003, 1, 2.4);
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.12, 0.072, 0.014, 1, 2.5));

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'back';
            const vent = markNamedPart(makeMesh(`overhead_vent_${zTag}`, ventGeo, matFrame));
            vent.position.set(0, ventY, zSgn * (L.wallD * 0.5 + 0.016));
            if (zSgn < 0) vent.rotation.y = Math.PI;
            animGroup.add(vent);

            for (let si = -1; si <= 1; si++) {
                const slat = makeMesh(`vent_slat_${zTag}_${si + 2}`, slatGeo, matHardware);
                slat.position.set(0, ventY + si * (ventH * 0.22), zSgn * (L.wallD * 0.5 + 0.024));
                slat.rotation.x = zSgn * 0.35;
                animGroup.add(slat);
            }
        }

        for (const xSgn of [-1, 1]) {
            const xTag = xSgn > 0 ? 'l' : 'r';
            const pod = markNamedPart(makeMesh(`rail_actuator_pod_${xTag}`, podGeo, matHazard));
            pod.position.set(xSgn * 0.62, ventY, L.wallD * 0.5 + 0.028);
            animGroup.add(pod);

            makeStrutBetween(
                `actuator_rod_${xTag}`,
                [xSgn * 0.53, ventY, L.wallD * 0.5 + 0.028],
                [xSgn * 0.35, ventY, L.wallD * 0.5 + 0.024],
                0.016, matHardware, { embed: 0.018, radialSeg: 8, parent: animGroup }
            );
        }

        const beaconBar = markNamedPart(makeMesh('overhead_status_beacon', makeRoundedBox(0.32, 0.032, 0.036, 0.008, 1, 2.4), matGlow, false));
        beaconBar.position.set(0, L.doorH + 0.095, L.wallD * 0.5 + 0.022);
        animGroup.add(beaconBar);

        ventGeo.dispose();
        slatGeo.dispose();
        podGeo.dispose();
    }

    // 5. Optional Biometric Control Keypad Consoles (front-right & rear-left)
    if (hasControlKeypad) {
        const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.34, 0.068, 0.014, 1, 2.5));
        const ledGeo = makeRoundedBox(0.14, 0.020, 0.018, 0.005, 1, 2.4);

        const keypadSpecs = [
            { tag: 'front', xSgn: -1, zSgn: 1 },
            { tag: 'back', xSgn: 1, zSgn: -1 }
        ];
        for (const ks of keypadSpecs) {
            const kx = ks.xSgn * 0.74;
            const ky = 1.26;
            const kz = ks.zSgn * (L.wallD * 0.5 + 0.030);
            const panel = markNamedPart(makeMesh(`keypad_console_${ks.tag}`, consoleGeo, matFrame));
            panel.position.set(kx, ky, kz);
            animGroup.add(panel);

            mountSurfaceDecal(`keypad_screen_${ks.tag}`, panel, decalKeypad, [0.16, 0.22], {
                face: ks.zSgn > 0 ? '+z' : '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.02], parent: animGroup
            });

            const led = makeMesh(`keypad_status_led_${ks.tag}`, ledGeo, matGlow, false);
            led.position.set(kx, ky + 0.135, kz + ks.zSgn * 0.032);
            animGroup.add(led);

            const conduitPts = [
                [kx, ky + 0.16, kz - ks.zSgn * 0.012],
                [kx, L.doorH + 0.04, kz - ks.zSgn * 0.012],
                [kx, L.doorH + 0.12, ks.zSgn * (L.wallD * 0.5 - 0.01)]
            ];
            const conduit = makeMesh(`keypad_conduit_${ks.tag}`, makeTaperedTube(conduitPts, 0.016, 10, 8), matHardware);
            animGroup.add(conduit);
        }
        consoleGeo.dispose();
        ledGeo.dispose();
    }

    // 6. Bi-Parting Sliding Airlock Leaves (Dual Prismatic Slide Rigs)
    const leafSlabGeo = makeRoundedBox(L.leafW, L.leafH, L.leafD, 0.012, 2, 2.5);
    const leafRecessGeo = makeRecessedPanel(L.leafW * 0.72, L.leafH * 0.34, 0.026, 0.030, 0.016, 0.006);
    const viewportBezelGeo = makeRecessedPanel(0.24, 0.34, 0.032, 0.032, 0.020, 0.008);
    const viewportGlassGeo = makeRoundedBox(0.18, 0.28, 0.016, 0.004, 1, 2.4);
    const gasketGeo = makeRoundedBox(0.024, L.leafH - 0.02, L.leafD + 0.008, 0.005, 1, 2.4);
    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.11, 0.052, 0.008, 1, 2.5));
    const handleGeo = makeRoundedBox(0.032, 0.28, 0.036, 0.008, 1, 2.4);
    const seamGlowGeo = makeRoundedBox(0.014, 0.52, L.leafD + 0.012, 0.004, 1, 2.4);
    const rivetGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    const doorOffsets = {};
    for (const xSgn of [1, -1]) {
        const tag = xSgn > 0 ? 'l' : 'r';
        const pivotName = `door_${tag}_pivot`;
        const doorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [xSgn * L.leafW * 0.5, L.sillH, 0], {
            role: 'door_slide',
            kind: 'prismatic_slide',
            axes: ['x'],
            slideAxis: [xSgn, 0, 0],
            limitsMeters: { x: xSgn > 0 ? [0, L.maxSlide] : [-L.maxSlide, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_slide_offset`, {
            rot: [0, 0, 0],
            pos: [xSgn * openAmount * L.maxSlide, 0, 0]
        });
        doorOffsets[tag] = doorOff;

        const leafMesh = markNamedPart(makeMesh(`airlock_leaf_${tag}`, leafSlabGeo, matDoor));
        leafMesh.position.set(0, L.leafH * 0.5, 0);
        doorOff.add(leafMesh);

        const gasket = makeMesh(`leaf_gasket_${tag}`, gasketGeo, matFrame);
        gasket.position.set(-xSgn * (L.leafW * 0.5 - 0.008), L.leafH * 0.5, 0);
        doorOff.add(gasket);

        const seamGlow = makeMesh(`leaf_status_strip_${tag}`, seamGlowGeo, matGlow, false);
        seamGlow.position.set(-xSgn * (L.leafW * 0.5 - 0.036), L.leafH * 0.54, 0);
        doorOff.add(seamGlow);

        const boltYs = xSgn > 0 ? [0.56, 1.38] : [0.76, 1.58];
        for (const [bi, by] of boltYs.entries()) {
            const bolt = makeMesh(`leaf_lock_bolt_${tag}_${bi + 1}`, boltGeo, matHardware);
            bolt.position.set(-xSgn * (L.leafW * 0.5 + 0.004), by, 0);
            doorOff.add(bolt);
        }

        const glass = makeMesh(`leaf_viewport_glass_${tag}`, viewportGlassGeo, matGlass, false);
        glass.position.set(xSgn * 0.03, 1.48, 0);
        doorOff.add(glass);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'front' : 'back';
            const lowerBay = makeMesh(`leaf_armor_bay_${tag}_${zTag}`, leafRecessGeo, matBulkhead);
            lowerBay.position.set(xSgn * 0.02, 0.54, zSgn * (L.leafD * 0.5 + 0.005));
            if (zSgn < 0) lowerBay.rotation.y = Math.PI;
            doorOff.add(lowerBay);

            const bezel = makeMesh(`leaf_viewport_bezel_${tag}_${zTag}`, viewportBezelGeo, matFrame);
            bezel.position.set(xSgn * 0.03, 1.48, zSgn * (L.leafD * 0.5 + 0.006));
            if (zSgn < 0) bezel.rotation.y = Math.PI;
            doorOff.add(bezel);

            const handle = makeMesh(`leaf_grab_handle_${tag}_${zTag}`, handleGeo, matHazard);
            handle.position.set(-xSgn * 0.14, 1.02, zSgn * (L.leafD * 0.5 + 0.014));
            doorOff.add(handle);

            for (const [ri, ry] of [0.16, 1.86].entries()) {
                const rivet = makeMesh(`leaf_rivet_${tag}_${zTag}_${ri + 1}`, rivetGeo, matHardware);
                rivet.position.set(xSgn * 0.17, ry, zSgn * (L.leafD * 0.5 + 0.004));
                doorOff.add(rivet);
            }
        }

        mountSurfaceDecal(`leaf_stencil_${tag}`, leafMesh, decalDoorStencil, [0.24, 0.18], {
            face: '+z', surfaceOffset: 0.0045, offsetUV: [xSgn * 0.02, 0.02], parent: doorOff
        });
    }

    leafSlabGeo.dispose();
    leafRecessGeo.dispose();
    viewportBezelGeo.dispose();
    viewportGlassGeo.dispose();
    gasketGeo.dispose();
    boltGeo.dispose();
    handleGeo.dispose();
    seamGlowGeo.dispose();
    rivetGeo.dispose();

    // 7. Sockets & Analytical Physics Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.74, 1.84, L.wallD * 0.5 + 0.006], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    const sideColW = (L.wallW - L.doorW) * 0.5;
    addCollider({
        name: 'col_pier_left', type: 'box', parentNode: animGroup,
        center: [L.wallW * 0.5 - sideColW * 0.5, L.doorH * 0.5, 0],
        halfExtents: [sideColW * 0.5, L.doorH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_right', type: 'box', parentNode: animGroup,
        center: [-(L.wallW * 0.5 - sideColW * 0.5), L.doorH * 0.5, 0],
        halfExtents: [sideColW * 0.5, L.doorH * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_header', type: 'box', parentNode: animGroup,
        center: [0, L.doorH + (L.wallH - L.doorH) * 0.5, 0],
        halfExtents: [L.wallW * 0.5, (L.wallH - L.doorH) * 0.5, L.wallD * 0.5], layer: 'architecture'
    });
    addCollider({
        name: 'col_door_leaf_l', type: 'box', parentNode: doorOffsets.l,
        center: [0, L.leafH * 0.5, 0],
        halfExtents: [L.leafW * 0.5, L.leafH * 0.5, L.leafD * 0.5], layer: 'mechanism'
    });
    addCollider({
        name: 'col_door_leaf_r', type: 'box', parentNode: doorOffsets.r,
        center: [0, L.leafH * 0.5, 0],
        halfExtents: [L.leafW * 0.5, L.leafH * 0.5, L.leafD * 0.5], layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}