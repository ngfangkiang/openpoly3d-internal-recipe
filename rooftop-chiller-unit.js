// Asset: rooftop_chiller_unit | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Industrial air-cooled rooftop HVAC chiller with twin spinning condenser fans, louvered coil bays, pipe manifold, and asymmetric control cabinet.

export const meta = {
    id: 'rooftop_chiller_unit',
    name: 'Rooftop Chiller Unit',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['hvac', 'chiller', 'rooftop', 'factory', 'machinery', 'industrial', 'fan'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_slate', options: ['industrial_slate', 'clean_white', 'hazard_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 5, min: 4, max: 7, step: 1 },
        hasControlCabinet: { type: 'boolean', group: 'structure', default: true },
        hasWeatherHood: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Slate Chiller', values: { colorway: 'industrial_slate', accentColor: '', bladeCount: 5, hasControlCabinet: true, hasWeatherHood: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Unit', values: { colorway: 'clean_white', accentColor: '', bladeCount: 4, hasControlCabinet: false, hasWeatherHood: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 7-Blade Chiller', values: { colorway: 'hazard_olive', accentColor: '', bladeCount: 7, hasControlCabinet: true, hasWeatherHood: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Telemetry', values: { colorway: 'industrial_slate', accentColor: '#00E5FF', bladeCount: 6, hasControlCabinet: true, hasWeatherHood: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Open-Shroud Unit', values: { colorway: 'clean_white', accentColor: '#FF9E2C', bladeCount: 5, hasControlCabinet: true, hasWeatherHood: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rooftop_exhaust_fan', 'industrial_cooling_tower', 'hvac_duct_manifold', 'backup_diesel_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_slate', 'clean_white', 'hazard_olive'], 'industrial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 7, 5);
    const hasControlCabinet = options.hasControlCabinet !== undefined ? Boolean(options.hasControlCabinet) : true;
    const hasWeatherHood = options.hasWeatherHood !== undefined ? Boolean(options.hasWeatherHood) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasControlCabinet, hasWeatherHood, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_slate: { body: '#6D7A8A', frame: '#3A414A', metal: '#B8C4D0', copper: '#C88A4B', valve: '#C93B4B', skid: '#282D35', glow: '#00E5FF' },
        clean_white: { body: '#DCE3EA', frame: '#47525E', metal: '#C6D0DA', copper: '#D4A24C', valve: '#2F6FD6', skid: '#2E333B', glow: '#3FB950' },
        hazard_olive: { body: '#556352', frame: '#333A34', metal: '#B4BEC8', copper: '#D4A24C', valve: '#E07A2F', skid: '#24292E', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padH: 0.08 * S,
        railH: 0.11 * S,
        skidTopY: 0.175 * S,
        bodyW: 2.08 * S,
        bodyD: 1.14 * S,
        lowerH: 0.52 * S,
        upperW: 2.00 * S,
        upperD: 1.08 * S,
        upperH: 0.62 * S,
        lowerCenterY: 0.175 * S + 0.25 * S,
        upperCenterY: 0.175 * S + 0.50 * S + 0.30 * S,
        deckTopY: 0.175 * S + 0.50 * S + 0.60 * S,
        bayW: 0.78 * S,
        bayH: 0.44 * S,
        bayD: 0.09 * S,
        fanOffsetX: 0.48 * S,
        rFan: 0.36 * S,
        rHub: 0.095 * S,
        shroudH: 0.18 * S,
        rPipe: 0.058 * S,
        rValve: 0.125 * S,
        rGauge: 0.095 * S,
        cabW: 0.32 * S,
        cabH: 0.66 * S,
        cabD: 0.54 * S,
        hasControlCabinet: hasControlCabinet ? 1 : 0,
        hasWeatherHood: hasWeatherHood ? 1 : 0
    });

    const matSkid = makeMat('mat_chiller_skid', 'stone_mineral', { color: pal.skid, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matBody = makeMat('mat_chiller_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.36, microKind: 'panel_lines' });
    const matFrame = makeMat('mat_chiller_frame', 'secondary_trim', { color: pal.frame, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.78 });
    const matMetal = makeMat('mat_chiller_metal', 'metal_hardware', { color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90 });
    const matCopper = makeMat('mat_chiller_copper', 'metal_hardware', { color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88 });
    const matRotor = makeMat('mat_chiller_rotor', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_y' });
    const matValve = makeMat('mat_chiller_valve', 'metal_hardware', { color: pal.valve, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.80, aoAxis: 'radial_z' });
    const matBeacon = makeMat('mat_chiller_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_chiller_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#252A34';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.78, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.68, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = '#1A1F28';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.73, h * 0.29); ctx2d.stroke();
        ctx2d.fillStyle = '#1A1F28';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.48);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });

    const matNameplate = makeCanvasDecal('mat_chiller_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A838';
        ctx2d.fillRect(0, 0, w, h * 0.24);
        ctx2d.fillStyle = '#1A1F28';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION HVAC', w * 0.5, h * 0.18, w * 0.88);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CH-480R', w * 0.5, h * 0.56, w * 0.86);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('400V 3-PH', w * 0.5, h * 0.82, w * 0.86);
    }, { width: 256, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });

    const matHmi = makeCanvasDecal('mat_chiller_hmi', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('6.4 C', w * 0.5, h * 0.44, w * 0.80);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('FLOW OK', w * 0.5, h * 0.72, w * 0.80);
        ctx2d.fillStyle = '#E8A838';
        ctx2d.fillRect(28, h * 0.82, w * 0.58, 12);
    }, { width: 256, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chiller_body) matByName.mat_chiller_body.color.set(p.body);
        if (matByName.mat_chiller_frame) matByName.mat_chiller_frame.color.set(p.frame);
        if (matByName.mat_chiller_metal) matByName.mat_chiller_metal.color.set(p.metal);
        if (matByName.mat_chiller_copper) matByName.mat_chiller_copper.color.set(p.copper);
        if (matByName.mat_chiller_rotor) matByName.mat_chiller_rotor.color.set(p.metal);
        if (matByName.mat_chiller_valve) matByName.mat_chiller_valve.color.set(p.valve);
        if (matByName.mat_chiller_skid) matByName.mat_chiller_skid.color.set(p.skid);
        if (matByName.mat_chiller_beacon) {
            matByName.mat_chiller_beacon.color.set(g);
            setDayEmissive(matByName.mat_chiller_beacon, g, 0.28);
            setNightEmissive(matByName.mat_chiller_beacon, g, 1.55);
        }
        if (matByName.mat_chiller_hmi) {
            setDayEmissive(matByName.mat_chiller_hmi, g, 0.25);
            setNightEmissive(matByName.mat_chiller_hmi, g, 1.30);
        }
    });

    const padGeo = makeRoundedBox(0.24 * S, L.padH, 0.22 * S, 0.02 * S, 2, 2.5);
    const boltGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`chiller_iso_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matSkid);
            pad.position.set(sx * (L.bodyW * 0.44), L.padH * 0.5, sz * (L.bodyD * 0.43));
            animGroup.add(pad);
            const bolt = makeMesh(`chiller_skid_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
            bolt.position.set(sx * (L.bodyW * 0.48), L.skidTopY + 0.012 * S, sz * (L.bodyD * 0.43));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.16 * S, L.railH, 0.13 * S, 0.02 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`chiller_skid_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matFrame));
        rail.position.set(0, L.padH + L.railH * 0.42, sz * (L.bodyD * 0.43));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const crossGeo = makeRoundedBox(0.11 * S, 0.08 * S, L.bodyD * 0.86, 0.016 * S, 1, 2.5);
    for (const sx of [-1, 0, 1]) {
        const cross = makeMesh(`chiller_skid_cross_${sx + 1}`, crossGeo, matFrame);
        cross.position.set(sx * (L.bodyW * 0.34), L.padH + 0.042 * S, 0);
        animGroup.add(cross);
    }
    crossGeo.dispose();

    const lowerBody = markNamedPart(makeMesh('chiller_compressor_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.lowerH, L.bodyD, 0.035 * S, 2, 2.5)), matBody));
    lowerBody.position.set(0, L.lowerCenterY, 0);
    animGroup.add(lowerBody);

    const upperBody = markNamedPart(makeMesh('chiller_condenser_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.04 * S, 2, 2.55)), matBody));
    upperBody.position.set(0, L.upperCenterY, 0);
    animGroup.add(upperBody);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.lowerH + L.upperH + 0.02 * S, 0.11 * S, 0.02 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`chiller_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matFrame);
            post.position.set(sx * (L.bodyW * 0.5 - 0.025 * S), L.skidTopY + (L.lowerH + L.upperH) * 0.5, sz * (L.bodyD * 0.5 - 0.025 * S));
            animGroup.add(post);
        }
    }
    postGeo.dispose();

    const bayFrontGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.035 * S, 0.045 * S, 0.008 * S, { upAxis: '+z' });
    const bayBackGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.035 * S, 0.045 * S, 0.008 * S, { upAxis: '-z' });
    const slatGeo = makeRoundedBox(L.bayW - 0.09 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.04 * S, 0.032 * S, 0.16 * S, 0.008 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const faceTag = sz > 0 ? 'f' : 'b';
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const bx = sx * L.fanOffsetX;
            const bz = sz * (L.upperD * 0.5 + 0.03 * S);
            const bay = makeMesh(`chiller_louver_bay_${faceTag}_${sideTag}`, sz > 0 ? bayFrontGeo : bayBackGeo, matFrame);
            bay.position.set(bx, L.upperCenterY, bz);
            animGroup.add(bay);
            for (let k = 0; k < 4; k++) {
                const slat = makeMesh(`chiller_fin_${faceTag}_${sideTag}_${k + 1}`, slatGeo, matCopper);
                slat.position.set(bx, L.upperCenterY - 0.135 * S + k * 0.09 * S, sz * (L.upperD * 0.5 + 0.056 * S));
                slat.rotation.x = sz * 0.28;
                animGroup.add(slat);
            }
            if (hasWeatherHood) {
                const hood = makeMesh(`chiller_rain_hood_${faceTag}_${sideTag}`, hoodGeo, matFrame);
                hood.position.set(bx, L.upperCenterY + L.bayH * 0.5 + 0.022 * S, sz * (L.upperD * 0.5 + 0.072 * S));
                hood.rotation.x = sz * 0.24;
                animGroup.add(hood);
            }
        }
    }
    bayFrontGeo.dispose();
    bayBackGeo.dispose();
    slatGeo.dispose();
    hoodGeo.dispose();

    const shroudGeo = makeLatheProfile([
        [L.rFan + 0.035 * S, -0.02 * S],
        [L.rFan + 0.075 * S, -0.02 * S],
        [L.rFan + 0.068 * S, L.shroudH * 0.72],
        [L.rFan + 0.095 * S, L.shroudH],
        [L.rFan + 0.022 * S, L.shroudH],
        [L.rFan + 0.014 * S, L.shroudH * 0.65],
        [L.rFan + 0.035 * S, -0.02 * S]
    ], 22);
    const hubGeo = makeLatheProfile([[0, -0.04 * S], [L.rHub, -0.04 * S], [L.rHub * 0.92, 0.04 * S], [L.rHub * 0.60, 0.065 * S], [0, 0.065 * S]], 14);
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFan * 0.76, 0.018 * S, 0.115 * S, 0.006 * S, 1, 2.4));
    const guardRingGeo = new THREE.TorusGeometry(L.rFan + 0.01 * S, 0.012 * S, 8, 22);
    guardRingGeo.rotateX(Math.PI * 0.5);
    const guardBarGeo = makeRoundedBox((L.rFan + 0.04 * S) * 2, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5);

    for (let fi = 0; fi < 2; fi++) {
        const sgn = fi === 0 ? -1 : 1;
        const fx = sgn * L.fanOffsetX;
        const shroud = markNamedPart(makeMesh(`chiller_fan_shroud_${fi + 1}`, shroudGeo, matFrame));
        shroud.position.set(fx, L.deckTopY, 0);
        animGroup.add(shroud);

        const pivotName = fi === 0 ? 'rotor_pivot' : 'rotor_2_pivot';
        const rotorPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [fx, L.deckTopY + L.shroudH * 0.52, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: fi === 0 ? 44 : -44, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        rotorPivot.add(makeMesh(`chiller_fan_hub_${fi + 1}`, hubGeo, matRotor));
        for (let b = 0; b < bladeCount; b++) {
            const ang = (b / bladeCount) * Math.PI * 2;
            const blade = makeMesh(`chiller_fan_${fi + 1}_blade_${b + 1}`, bladeGeo, matRotor);
            const rMid = L.rHub + L.rFan * 0.36;
            blade.position.set(Math.cos(ang) * rMid, 0, Math.sin(ang) * rMid);
            blade.rotation.set(0.32, -ang, 0);
            rotorPivot.add(blade);
        }

        if (hasWeatherHood) {
            const gRing = makeMesh(`chiller_fan_guard_ring_${fi + 1}`, guardRingGeo, matMetal);
            gRing.position.set(fx, L.deckTopY + L.shroudH + 0.004 * S, 0);
            const gBar1 = makeMesh(`chiller_fan_guard_bar_a_${fi + 1}`, guardBarGeo, matMetal);
            gBar1.position.set(fx, L.deckTopY + L.shroudH + 0.004 * S, 0);
            const gBar2 = makeMesh(`chiller_fan_guard_bar_b_${fi + 1}`, guardBarGeo, matMetal);
            gBar2.position.set(fx, L.deckTopY + L.shroudH + 0.004 * S, 0);
            gBar2.rotation.y = Math.PI * 0.5;
            animGroup.add(gRing, gBar1, gBar2);
        }
    }
    shroudGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();
    guardRingGeo.dispose();
    guardBarGeo.dispose();

    const pipeX = -(L.bodyW * 0.5);
    const flangeGeo = makeLatheProfile([
        [L.rPipe * 0.72, 0], [L.rPipe * 1.65, 0], [L.rPipe * 1.65, 0.032 * S],
        [L.rPipe * 1.05, 0.032 * S], [L.rPipe * 1.05, 0.14 * S], [L.rPipe * 0.72, 0.14 * S]
    ], 14);
    const pipeZList = [0.24 * S, -0.24 * S];
    for (let pi = 0; pi < 2; pi++) {
        const pz = pipeZList[pi];
        const py = L.lowerCenterY + (pi === 0 ? 0.06 * S : -0.06 * S);
        const pipe = makeMesh(`chiller_manifold_pipe_${pi + 1}`, makeTaperedTube([
            [pipeX + 0.06 * S, py, pz],
            [pipeX - 0.16 * S, py, pz],
            [pipeX - 0.24 * S, py, pz]
        ], L.rPipe, 10, 12), matMetal);
        animGroup.add(pipe);
        const flange = makeMesh(`chiller_pipe_flange_${pi + 1}`, flangeGeo, matFrame);
        flange.rotation.z = Math.PI * 0.5;
        flange.position.set(pipeX - 0.18 * S, py, pz);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
        const cy = L.upperCenterY - 0.16 * S + ci * 0.16 * S;
        const uBend = makeMesh(`chiller_copper_ubend_${ci + 1}`, makeTaperedTube([
            [pipeX + 0.06 * S, cy, -0.22 * S],
            [pipeX - 0.07 * S, cy, -0.14 * S],
            [pipeX - 0.09 * S, cy, 0],
            [pipeX - 0.07 * S, cy, 0.14 * S],
            [pipeX + 0.06 * S, cy, 0.22 * S]
        ], 0.024 * S, 12, 8), matCopper);
        animGroup.add(uBend);
    }

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [pipeX - 0.14 * S, L.lowerCenterY + 0.06 * S, 0.36 * S], {
        role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const vStemGeo = makeLatheProfile([[0, -0.13 * S], [0.024 * S, -0.13 * S], [0.024 * S, 0.02 * S], [0, 0.02 * S]], 10);
    vStemGeo.rotateX(Math.PI * 0.5);
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
    const vSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const vSpoke1 = makeMesh('chiller_valve_spoke_1', vSpokeGeo, matValve);
    const vSpoke2 = makeMesh('chiller_valve_spoke_2', vSpokeGeo, matValve);
    vSpoke2.rotation.z = Math.PI * 0.5;
    valvePivot.add(makeMesh('chiller_valve_stem', vStemGeo, matMetal), makeMesh('chiller_valve_rim', vRimGeo, matValve), vSpoke1, vSpoke2);
    vStemGeo.dispose();
    vRimGeo.dispose();
    vSpokeGeo.dispose();

    const gaugeGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.055 * S], [L.rGauge * 0.90, 0.062 * S], [0, 0.062 * S]], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('chiller_gauge_housing', gaugeGeo, matMetal));
    gaugeBody.position.set(-0.56 * S, L.lowerCenterY + 0.04 * S, L.bodyD * 0.5 - 0.01 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    mountSurfaceDecal('chiller_pressure_gauge', gaugeBody, matGauge, [L.rGauge * 1.60, L.rGauge * 1.60], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    mountSurfaceDecal('chiller_unit_nameplate', lowerBody, matNameplate, [0.38 * S, 0.22 * S], {
        face: '+z', offsetUV: [0.46 * S, 0.02 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    let cabBox = null;
    if (hasControlCabinet) {
        const cabX = L.bodyW * 0.5 + L.cabW * 0.5 - 0.02 * S;
        const cabY = L.skidTopY + L.cabH * 0.5 + 0.14 * S;
        cabBox = markNamedPart(makeMesh('chiller_control_cabinet', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.026 * S, 2, 2.5)), matFrame));
        cabBox.position.set(cabX, cabY, 0.12 * S);
        animGroup.add(cabBox);

        mountSurfaceDecal('chiller_hmi_display', cabBox, matHmi, [0.22 * S, 0.16 * S], {
            face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const conduit = makeMesh('chiller_power_conduit', makeTaperedTube([
            [cabX, cabY + L.cabH * 0.45, -0.02 * S],
            [cabX, cabY + L.cabH * 0.62, -0.02 * S],
            [L.bodyW * 0.5 - 0.04 * S, cabY + L.cabH * 0.62, -0.02 * S]
        ], 0.026 * S, 10, 8), matMetal);
        animGroup.add(conduit);

        const beaconBase = makeMesh('chiller_beacon_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.036 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 12), matMetal);
        beaconBase.position.set(cabX, cabY + L.cabH * 0.5 - 0.008 * S, 0.24 * S);
        const beaconDome = markNamedPart(makeMesh('chiller_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matBeacon, false));
        beaconDome.position.set(cabX, cabY + L.cabH * 0.5 + 0.068 * S, 0.24 * S);
        animGroup.add(beaconBase, beaconDome);
    }

    addSocket('port_a', animGroup, [pipeX - 0.24 * S, L.lowerCenterY + 0.06 * S, 0.24 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [pipeX - 0.24 * S, L.lowerCenterY - 0.06 * S, -0.24 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([lowerBody, upperBody], { name: 'col_chiller_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (cabBox) {
        addAutoCollider(cabBox, { name: 'col_chiller_cabinet', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}