// Asset: railway_platform_bench | Pack: railway_metro_pack | OpenPoly3D V1.0 Recipe
// Heritage railway platform bench with sculpted cast-iron scroll frames, contoured timber slats,
// optional enamel station plaque, and asymmetric platform lantern post.

export const meta = {
    id: 'railway_platform_bench',
    name: 'Railway Platform Bench',
    pack: 'railway_metro_pack',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'station_signage', 'platform_lighting', 'surface_placement'],
    sceneTags: ['bench', 'railway', 'platform', 'station', 'transit', 'seating', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'metro_crimson', 'nordic_transit'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.90, min: 1.45, max: 2.35, step: 0.15 },
        hasStationPlaque: { type: 'boolean', group: 'structure', default: true },
        hasPlatformLamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Heritage Oak Station Bench', values: { colorway: 'heritage_oak', accentColor: '', widthSpan: 1.90, hasStationPlaque: true, hasPlatformLamp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Commuter Bench', values: { colorway: 'nordic_transit', accentColor: '', widthSpan: 1.45, hasStationPlaque: false, hasPlatformLamp: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Concourse Bench', values: { colorway: 'metro_crimson', accentColor: '', widthSpan: 2.35, hasStationPlaque: true, hasPlatformLamp: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Express Platform', values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', widthSpan: 2.05, hasStationPlaque: true, hasPlatformLamp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Enamel Bench', values: { colorway: 'metro_crimson', accentColor: '#00E5FF', widthSpan: 1.75, hasStationPlaque: true, hasPlatformLamp: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['railway_platform_clock', 'station_ticket_kiosk', 'metro_platform_canopy', 'vintage_luggage_trolley'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'metro_crimson', 'nordic_transit'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.35, 1.90);
    const hasStationPlaque = options.hasStationPlaque !== undefined ? Boolean(options.hasStationPlaque) : true;
    const hasPlatformLamp = options.hasPlatformLamp !== undefined ? Boolean(options.hasPlatformLamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasStationPlaque, hasPlatformLamp, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        heritage_oak: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#313842', brass: '#D4A24C', enamel: '#214A3B', glow: '#FF9E2C', signBg: '#1C3F33', signText: '#FFF6E5' },
        metro_crimson: { wood: '#874534', woodDark: '#5B2D22', iron: '#2A2E35', brass: '#B8C4D0', enamel: '#9E2A38', glow: '#FFB84D', signBg: '#8B2230', signText: '#FFF6E5' },
        nordic_transit: { wood: '#CFAF82', woodDark: '#9A7D56', iron: '#3B4859', brass: '#C4CFD9', enamel: '#2A5C8A', glow: '#00E5FF', signBg: '#224B73', signText: '#F2F7FC' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCenterSupport = widthSpan >= 1.80;
    const hasCenterDivider = widthSpan >= 2.05;
    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        benchD: 0.64 * S,
        seatY: 0.45 * S,
        seatD: 0.44 * S,
        backTopY: 0.92 * S,
        armY: 0.65 * S,
        frameThick: 0.044 * S,
        frameInsetX: 0.13 * S,
        slatThick: 0.032 * S,
        seatSlatD: 0.072 * S,
        backSlatH: 0.076 * S,
        plaqueW: Math.min(0.86, widthSpan * 0.48) * S,
        plaqueH: 0.24 * S,
        lampPostH: 1.54 * S,
        rPostBase: 0.056 * S,
        rPostShaft: 0.026 * S,
        rGlobe: 0.098 * S,
        rBolt: 0.011 * S
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const weatherPreset = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const matWood = makeMat('mat_bench_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: weatherPreset });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: weatherPreset });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weatherPreset });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
    const matEnamel = makeMat('mat_bench_enamel', 'secondary_trim', { color: pal.enamel, roughness: 0.42, metalness: 0.08 });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = pal.signText;
        ctx.lineWidth = 2;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(36, Math.round(h * 0.56), w - 72, 4);
        ctx.fillStyle = pal.signText;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 52px sans-serif';
        ctx.fillText('PLATFORM 4', w * 0.5, h * 0.36, w - 80);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('CENTRAL EXPRESS  ·  LINE 2', w * 0.5, h * 0.74, w - 88);
    }, { width: 512, height: 192, roughness: 0.32, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_enamel) matByName.mat_bench_enamel.color.set(p.enamel);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.25);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    const seatColliderNodes = [];
    const backColliderNodes = [];

    const frameXList = hasCenterSupport
        ? [-(L.benchW * 0.5 - L.frameInsetX), 0, L.benchW * 0.5 - L.frameInsetX]
        : [-(L.benchW * 0.5 - L.frameInsetX), L.benchW * 0.5 - L.frameInsetX];

    // Sculpted cast-iron side frame profile in (u = +Z, v = +Y)
    const endFramePts = [
        [0.255 * S, 0.022 * S],
        [0.240 * S, 0.24 * S],
        [0.258 * S, 0.405 * S],
        [0.250 * S, 0.625 * S],
        [0.195 * S, 0.650 * S],
        [0.015 * S, 0.635 * S],
        [-0.145 * S, 0.560 * S],
        [-0.255 * S, 0.905 * S],
        [-0.312 * S, 0.895 * S],
        [-0.228 * S, 0.440 * S],
        [-0.245 * S, 0.210 * S],
        [-0.270 * S, 0.022 * S],
        [-0.196 * S, 0.022 * S],
        [-0.172 * S, 0.295 * S],
        [-0.085 * S, 0.370 * S],
        [0.105 * S, 0.375 * S],
        [0.168 * S, 0.285 * S],
        [0.184 * S, 0.022 * S]
    ];
    const centerFramePts = [
        [0.245 * S, 0.022 * S],
        [0.232 * S, 0.24 * S],
        [0.245 * S, 0.425 * S],
        [-0.155 * S, 0.415 * S],
        [-0.252 * S, 0.895 * S],
        [-0.305 * S, 0.885 * S],
        [-0.224 * S, 0.440 * S],
        [-0.240 * S, 0.210 * S],
        [-0.262 * S, 0.022 * S],
        [-0.194 * S, 0.022 * S],
        [-0.172 * S, 0.295 * S],
        [-0.085 * S, 0.365 * S],
        [0.105 * S, 0.368 * S],
        [0.166 * S, 0.285 * S],
        [0.180 * S, 0.022 * S]
    ];
    const endFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(endFramePts, L.frameThick, 0.007 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
    const centerFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(centerFramePts, L.frameThick * 0.82, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }));
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.026 * S, 0.112 * S, 0.006 * S, 2, smoothVal));
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.006 * S], [L.rBolt * 0.72, 0.013 * S], [0, 0.015 * S]], lodSeg(8, 6));
    const scrollRingGeo = makeLatheProfile([[0.058 * S, -0.010 * S], [0.072 * S, -0.010 * S], [0.072 * S, 0.010 * S], [0.058 * S, 0.010 * S], [0.058 * S, -0.010 * S]], lodSeg(14, 10));

    for (let i = 0; i < frameXList.length; i++) {
        const fx = frameXList[i];
        const isEnd = i === 0 || i === frameXList.length - 1;
        const tag = fx < -0.01 ? 'r' : (fx > 0.01 ? 'l' : 'mid');
        const frameMesh = markNamedPart(makeMesh(`bench_frame_${tag}`, isEnd ? endFrameGeo : centerFrameGeo, matIron));
        frameMesh.position.set(fx, 0, 0);
        animGroup.add(frameMesh);
        seatColliderNodes.push(frameMesh);

        for (const [fTag, fz] of [['f', 0.218 * S], ['b', -0.232 * S]]) {
            const pad = makeMesh(`bench_foot_pad_${tag}_${fTag}`, footPadGeo, matIron);
            pad.position.set(fx, 0.013 * S, fz);
            animGroup.add(pad);
            for (const bSgn of [-1, 1]) {
                const footBolt = makeMesh(`bench_foot_bolt_${tag}_${fTag}_${bSgn > 0 ? 'l' : 'r'}`, boltGeo, matBrass, false);
                footBolt.position.set(fx + bSgn * 0.026 * S, 0.024 * S, fz + (fTag === 'f' ? 0.026 * S : -0.026 * S));
                animGroup.add(footBolt);
            }
        }

        if (isEnd) {
            const scrollMedallion = makeMesh(`bench_scroll_${tag}`, scrollRingGeo, matBrass);
            scrollMedallion.rotation.z = Math.PI * 0.5;
            scrollMedallion.position.set(fx, 0.505 * S, 0.08 * S);
            animGroup.add(scrollMedallion);

            const armCap = markNamedPart(makeMesh(`bench_armrest_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.028 * S, 0.34 * S, 0.010 * S, 2, smoothVal)), matWoodDark));
            armCap.position.set(fx, L.armY + 0.008 * S, 0.082 * S);
            armCap.rotation.x = -0.04;
            animGroup.add(armCap);
        }
    }

    if (hasCenterDivider) {
        const divLoopPts = [
            [0, 0.44 * S, 0.16 * S],
            [0, 0.58 * S, 0.14 * S],
            [0, 0.615 * S, 0.02 * S],
            [0, 0.58 * S, -0.14 * S],
            [0, 0.44 * S, -0.16 * S]
        ];
        const divMesh = markNamedPart(makeMesh('bench_center_divider', makeTaperedTube(divLoopPts, 0.015 * S, lodSeg(14, 10), lodSeg(8, 6), { profile: 'round', capEnds: true }), matIron));
        animGroup.add(divMesh);
    }

    // Horizontal under-seat stretcher rails & rear structural X-brace (zero coplanar crossing)
    const spanLeftX = frameXList[frameXList.length - 1];
    const spanRightX = frameXList[0];
    makeStrutBetween('bench_stretcher_front', [spanRightX, 0.345 * S, 0.145 * S], [spanLeftX, 0.345 * S, 0.145 * S], 0.017 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bench_stretcher_rear', [spanRightX, 0.335 * S, -0.145 * S], [spanLeftX, 0.335 * S, -0.145 * S], 0.017 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bench_back_upper_bar', [spanRightX, 0.855 * S, -0.268 * S], [spanLeftX, 0.855 * S, -0.268 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('bench_rear_brace_a', [spanRightX, 0.24 * S, -0.212 * S], [spanLeftX, 0.78 * S, -0.275 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('bench_rear_brace_b', [spanLeftX, 0.24 * S, -0.226 * S], [spanRightX, 0.78 * S, -0.289 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.018 * S });

    // Contoured seat slats (5 ergonomic slats with front waterfall lip)
    const seatSlatsSpec = [
        { z: 0.218 * S, y: L.seatY - 0.018 * S, rx: 0.32, mat: matWoodDark },
        { z: 0.128 * S, y: L.seatY - 0.004 * S, rx: 0.04, mat: matWood },
        { z: 0.036 * S, y: L.seatY - 0.008 * S, rx: -0.04, mat: matWood },
        { z: -0.056 * S, y: L.seatY - 0.014 * S, rx: -0.07, mat: matWood },
        { z: -0.146 * S, y: L.seatY - 0.016 * S, rx: -0.09, mat: matWoodDark }
    ];
    const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.seatSlatD, 0.010 * S, 2, smoothVal));
    for (let i = 0; i < seatSlatsSpec.length; i++) {
        const sp = seatSlatsSpec[i];
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${i + 1}`, seatSlatGeo, sp.mat));
        slat.position.set(0, sp.y, sp.z);
        slat.rotation.x = sp.rx;
        animGroup.add(slat);
        seatColliderNodes.push(slat);

        if (i === 0 || i === 2 || i === 4) {
            for (let fi = 0; fi < frameXList.length; fi++) {
                const bolt = makeMesh(`bench_seat_bolt_${i + 1}_${fi + 1}`, boltGeo, matBrass, false);
                bolt.position.set(frameXList[fi], sp.y + L.slatThick * 0.45, sp.z);
                bolt.rotation.x = sp.rx;
                animGroup.add(bolt);
            }
        }
    }

    // Reclined backrest slats (4 contoured timber slats)
    const backTiltX = -0.21;
    const backSlatsSpec = [
        { y: 0.565 * S, z: -0.172 * S, mat: matWoodDark },
        { y: 0.665 * S, z: -0.194 * S, mat: matWood },
        { y: 0.765 * S, z: -0.215 * S, mat: matWood },
        { y: 0.865 * S, z: -0.236 * S, mat: matWoodDark }
    ];
    const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.backSlatH, L.slatThick, 0.010 * S, 2, smoothVal));
    for (let i = 0; i < backSlatsSpec.length; i++) {
        const bp = backSlatsSpec[i];
        const slat = markNamedPart(makeMesh(`bench_back_slat_${i + 1}`, backSlatGeo, bp.mat));
        slat.position.set(0, bp.y, bp.z);
        slat.rotation.x = backTiltX;
        animGroup.add(slat);
        backColliderNodes.push(slat);

        if (i === 0 || i === 3) {
            for (let fi = 0; fi < frameXList.length; fi++) {
                const bolt = makeMesh(`bench_back_bolt_${i + 1}_${fi + 1}`, boltGeo, matBrass, false);
                bolt.position.set(frameXList[fi], bp.y, bp.z + L.slatThick * 0.48);
                bolt.rotation.x = Math.PI * 0.5 + backTiltX;
                animGroup.add(bolt);
            }
        }
    }

    // Functional right-side luggage/umbrella hook on -X armrest
    const hookPts = [
        [spanRightX - 0.016 * S, 0.52 * S, 0.235 * S],
        [spanRightX - 0.052 * S, 0.505 * S, 0.245 * S],
        [spanRightX - 0.068 * S, 0.535 * S, 0.245 * S]
    ];
    const bagHook = makeMesh('bench_bag_hook', makeTaperedTube(hookPts, [0.008 * S, 0.007 * S, 0.006 * S], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true }), matBrass);
    animGroup.add(bagHook);

    // Structure Knob 1: Heritage Station Nameplate Plaque
    if (hasStationPlaque) {
        const plaqueY = L.backTopY + L.plaqueH * 0.5 + 0.042 * S;
        const plaqueZ = -0.258 * S;
        const postSpanX = L.plaqueW * 0.36;
        for (const sgn of [-1, 1]) {
            const pTag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`bench_plaque_post_${pTag}`, [sgn * postSpanX, 0.845 * S, -0.264 * S], [sgn * postSpanX, plaqueY - L.plaqueH * 0.40, plaqueZ], 0.013 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
        const plaqueFrame = markNamedPart(makeMesh('bench_station_plaque_frame', makeRecessedPanel(L.plaqueW, L.plaqueH, 0.036 * S, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matIron));
        plaqueFrame.position.set(0, plaqueY, plaqueZ);
        animGroup.add(plaqueFrame);
        backColliderNodes.push(plaqueFrame);

        const plaquePlate = makeMesh('bench_station_plaque_plate', makeRoundedBox(L.plaqueW - 0.048 * S, L.plaqueH - 0.048 * S, 0.012 * S, 0.003 * S, 1, 2.4), matEnamel);
        plaquePlate.position.set(0, plaqueY, plaqueZ + 0.007 * S);
        animGroup.add(plaquePlate);

        mountSurfaceDecal('bench_station_plaque_decal', plaquePlate, matPlaqueDecal, [L.plaqueW - 0.054 * S, L.plaqueH - 0.054 * S], { face: '+z', surfaceOffset: 0.0045 });

        const plaqueCrest = makeMesh('bench_plaque_crest', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.62, 0.024 * S, 0.042 * S, 0.008 * S, 2, smoothVal)), matBrass);
        plaqueCrest.position.set(0, plaqueY + L.plaqueH * 0.5 + 0.008 * S, plaqueZ);
        const plaqueBackPlate = makeMesh('bench_plaque_back_plate', makeRoundedBox(L.plaqueW - 0.06 * S, L.plaqueH - 0.06 * S, 0.010 * S, 0.004 * S, 1, 2.4), matEnamel);
        plaqueBackPlate.position.set(0, plaqueY, plaqueZ - 0.021 * S);
        animGroup.add(plaqueCrest, plaqueBackPlate);
    }

    // Structure Knob 2: Asymmetric Heritage Railway Platform Lantern Bollard (+X side)
    if (hasPlatformLamp) {
        const lx = spanLeftX + 0.145 * S;
        const lz = -0.232 * S;

        // Bolted bridge brackets connecting lamp post cleanly to the +X bench frame
        makeStrutBetween('bench_lamp_tie_low', [spanLeftX, 0.26 * S, lz], [lx, 0.26 * S, lz], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('bench_lamp_tie_high', [spanLeftX, 0.855 * S, -0.268 * S], [lx, 0.855 * S, lz], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const postProfile = [
            [0, 0],
            [L.rPostBase * 1.15, 0],
            [L.rPostBase * 1.15, 0.032 * S],
            [L.rPostBase * 0.86, 0.065 * S],
            [L.rPostBase * 0.72, 0.24 * S],
            [L.rPostShaft * 1.45, 0.30 * S],
            [L.rPostShaft * 1.12, 0.34 * S],
            [L.rPostShaft * 1.02, L.lampPostH - 0.28 * S],
            [L.rPostShaft * 1.65, L.lampPostH - 0.25 * S],
            [L.rPostShaft * 1.25, L.lampPostH - 0.21 * S],
            [0, L.lampPostH - 0.21 * S]
        ];
        const postGeo = makeLatheProfile(postProfile, lodSeg(14, 10));
        const lampPost = markNamedPart(makeMesh('bench_lamp_post', postGeo, matIron));
        lampPost.position.set(lx, 0, lz);
        animGroup.add(lampPost);
        postGeo.dispose();

        const lanternBaseY = L.lampPostH - 0.215 * S;
        const galleryGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.078 * S, 0.030 * S], [0.068 * S, 0.042 * S], [0, 0.042 * S]], lodSeg(12, 8));
        const gallery = makeMesh('bench_lamp_gallery', galleryGeo, matBrass);
        gallery.position.set(lx, lanternBaseY, lz);
        animGroup.add(gallery);
        galleryGeo.dispose();

        const globeY = lanternBaseY + 0.036 * S;
        const globeGeo = makeLatheProfile([
            [0, 0],
            [0.058 * S, 0],
            [L.rGlobe * 0.92, 0.055 * S],
            [L.rGlobe, 0.115 * S],
            [L.rGlobe * 0.86, 0.175 * S],
            [0.066 * S, 0.200 * S],
            [0, 0.200 * S]
        ], lodSeg(14, 10));
        const lampGlobe = markNamedPart(makeMesh('bench_lamp_globe', globeGeo, matGlass, false));
        lampGlobe.position.set(lx, globeY, lz);
        animGroup.add(lampGlobe);
        globeGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, 0],
            [0.022 * S, 0.015 * S],
            [0.034 * S, 0.065 * S],
            [0.028 * S, 0.120 * S],
            [0, 0.140 * S]
        ], lodSeg(10, 8));
        const lampCore = markNamedPart(makeMesh('bench_lamp_core', coreGeo, matGlow, false));
        lampCore.position.set(lx, globeY + 0.026 * S, lz);
        animGroup.add(lampCore);
        coreGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI * 0.5) + Math.PI * 0.25;
            const cx = Math.cos(ang);
            const cz = Math.sin(ang);
            makeStrutBetween(
                `bench_lamp_cage_${k + 1}`,
                [lx + cx * 0.064 * S, globeY + 0.006 * S, lz + cz * 0.064 * S],
                [lx + cx * (L.rGlobe + 0.008 * S), globeY + 0.198 * S, lz + cz * (L.rGlobe + 0.008 * S)],
                0.0055 * S,
                matBrass,
                { parent: animGroup, embed: 0.008 * S }
            );
        }

        const capGeo = makeLatheProfile([
            [0, 0],
            [L.rGlobe * 1.24, 0],
            [L.rGlobe * 1.18, 0.020 * S],
            [L.rGlobe * 0.68, 0.068 * S],
            [0.028 * S, 0.102 * S],
            [0.018 * S, 0.145 * S],
            [0, 0.185 * S]
        ], lodSeg(12, 8));
        const lampCap = markNamedPart(makeMesh('bench_lamp_cap', capGeo, matIron));
        lampCap.position.set(lx, globeY + 0.195 * S, lz);
        animGroup.add(lampCap);
        capGeo.dispose();

        addAutoCollider([lampPost, lampGlobe, lampCap], { name: 'col_bench_lamp', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });
    }

    endFrameGeo.dispose();
    centerFrameGeo.dispose();
    footPadGeo.dispose();
    boltGeo.dispose();
    scrollRingGeo.dispose();
    seatSlatGeo.dispose();
    backSlatGeo.dispose();

    // Standard seating & placement sockets
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.26, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.26, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Tight L-shaped physics colliders for seat base and backrest
    addAutoCollider(seatColliderNodes, { name: 'col_bench_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backColliderNodes, { name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop' });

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