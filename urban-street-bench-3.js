// Asset: urban_street_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron & contoured timber civic bench with modular backrest, armrests, and under-seat LED strip.
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'urban_street_bench',
    name: 'Urban Street Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'urban_street_furniture', 'civic_rest'],
    sceneTags: ['bench', 'street', 'urban', 'park', 'campus', 'seating', 'furniture', 'wood', 'cast_iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_cedar', options: ['heritage_cedar', 'metro_slate', 'botanical_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.70, min: 1.30, max: 2.10, step: 0.20 },
        hasBackrest: { type: 'boolean', group: 'structure', default: true },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Cedar Bench',
            values: { colorway: 'heritage_cedar', accentColor: '', widthSpan: 1.70, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Park Bench',
            values: { colorway: 'botanical_sage', accentColor: '', widthSpan: 1.30, hasBackrest: true, hasArmrests: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Plaza 3-Seater',
            values: { colorway: 'metro_slate', accentColor: '', widthSpan: 2.10, hasBackrest: true, hasArmrests: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Promenade Glow',
            values: { colorway: 'heritage_cedar', accentColor: '#FF9E2C', widthSpan: 1.70, hasBackrest: true, hasArmrests: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Backless Metro Bench',
            values: { colorway: 'metro_slate', accentColor: '#00E5FF', widthSpan: 1.90, hasBackrest: false, hasArmrests: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['street_bollard_lamp', 'urban_trash_receptacle', 'civic_wayfinding_kiosk', 'park_planter_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_cedar', 'metro_slate', 'botanical_sage'], 'heritage_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 2.10, 1.70);
    const hasBackrest = options.hasBackrest !== undefined ? Boolean(options.hasBackrest) : true;
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBackrest, hasArmrests, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.55, 2.40);

    const PALETTES = {
        heritage_cedar: {
            wood: '#9C6B3F', woodDark: '#754C29', iron: '#353C45',
            brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C', plaqueBg: '#4A3820'
        },
        metro_slate: {
            wood: '#B8956A', woodDark: '#876A47', iron: '#2A3038',
            brass: '#B8C4D0', rubber: '#20242A', glow: '#00E5FF', plaqueBg: '#2F3844'
        },
        botanical_sage: {
            wood: '#A97848', woodDark: '#7A542F', iron: '#2F4F42',
            brass: '#D8B05C', rubber: '#252B28', glow: '#FFE08A', plaqueBg: '#283F35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        seatH: 0.45 * S,
        seatD: 0.48 * S,
        backTopY: 0.86 * S,
        backTiltRad: 0.21,
        armTopY: 0.64 * S,
        frameInsetX: 0.18 * S,
        frameThick: 0.044 * S,
        slatThick: 0.032 * S,
        slatD: 0.078 * S,
        backSlatH: 0.088 * S,
        rBolt: 0.0085 * S,
        rArmTube: 0.017 * S,
        rBrace: 0.013 * S,
        hasCenterFrame: widthSpan >= 1.85 ? 1 : 0,
        hasBackrestFlag: hasBackrest ? 1 : 0,
        hasArmrestsFlag: hasArmrests ? 1 : 0
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_bench_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        const rivets = [[42, 42], [w - 42, 42], [42, h - 42], [w - 42, h - 42]];
        ctx.fillStyle = pal.brass;
        for (const [rx, ry] of rivets) {
            ctx.beginPath();
            ctx.arc(rx, ry, 7, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFF2D6';
        ctx.font = 'bold 44px Georgia, serif';
        ctx.fillText('CIVIC PROMENADE', w * 0.5, h * 0.40, w - 120);
        ctx.fillStyle = pal.brass;
        ctx.font = '600 26px sans-serif';
        ctx.fillText('HERITAGE BENCH · EST. 1988', w * 0.5, h * 0.68, w - 140);
    }, { width: 512, height: 160, roughness: 0.30, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.12);
            setNightEmissive(matByName.mat_bench_glow, g, 1.55);
        }
    });

    const halfFrameX = L.benchW * 0.5 - L.frameInsetX;
    const frameXs = L.hasCenterFrame ? [-halfFrameX, 0, halfFrameX] : [-halfFrameX, halfFrameX];
    const frameTags = L.hasCenterFrame ? ['r', 'c', 'l'] : ['r', 'l'];

    const boltGeo = makeLatheProfile([
        [0, 0],
        [L.rBolt, 0],
        [L.rBolt, 0.004 * S],
        [L.rBolt * 0.72, 0.0085 * S],
        [0, 0.0105 * S]
    ], 8);

    const anchorBoltGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S, 0],
        [0.011 * S, 0.010 * S],
        [0.008 * S, 0.016 * S],
        [0, 0.016 * S]
    ], 6);

    const frontLegPts = [
        [0.255 * S, 0.018 * S],
        [0.190 * S, 0.018 * S],
        [0.175 * S, 0.210 * S],
        [0.190 * S, L.seatH - 0.025 * S],
        [0.242 * S, L.seatH - 0.025 * S],
        [0.236 * S, 0.220 * S]
    ];
    const frontLegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontLegPts, L.frameThick, 0.006 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }));

    const rearLegPts = [
        [-0.205 * S, 0.018 * S],
        [-0.270 * S, 0.018 * S],
        [-0.252 * S, 0.210 * S],
        [-0.242 * S, L.seatH - 0.028 * S],
        [-0.188 * S, L.seatH - 0.028 * S],
        [-0.194 * S, 0.220 * S]
    ];
    const rearLegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearLegPts, L.frameThick, 0.006 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    }));

    const seatCradlePts = [
        [0.252 * S, L.seatH - 0.068 * S],
        [0.120 * S, L.seatH - 0.082 * S],
        [-0.110 * S, L.seatH - 0.088 * S],
        [-0.246 * S, L.seatH - 0.072 * S],
        [-0.244 * S, L.seatH - 0.024 * S],
        [-0.105 * S, L.seatH - 0.034 * S],
        [0.115 * S, L.seatH - 0.028 * S],
        [0.248 * S, L.seatH - 0.020 * S]
    ];
    const seatCradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(seatCradlePts, L.frameThick * 1.06, 0.006 * S, {
        axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
    }));

    const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.016 * S, 0.110 * S, 0.005 * S, 2, smoothVal));
    const rubberPadGeo = makeRoundedBox(0.092 * S, 0.010 * S, 0.118 * S, 0.004 * S, 1, 2.5);
    const legArchGeo = makeTaperedTube([
        [0, 0.18 * S, 0.205 * S],
        [0, 0.245 * S, 0.095 * S],
        [0, 0.265 * S, -0.01 * S],
        [0, 0.240 * S, -0.11 * S],
        [0, 0.18 * S, -0.22 * S]
    ], 0.014 * S, 14, 8, { profile: 'rect', aspect: 1.25, normalHint: [0, 1, 0] });

    const scrollRingGeo = makeTaperedTube([
        [0, 0.30 * S, 0.0],
        [0, 0.335 * S, 0.036 * S],
        [0, 0.370 * S, 0.0],
        [0, 0.335 * S, -0.036 * S],
        [0, 0.30 * S, 0.0]
    ], 0.010 * S, 16, 6, { closed: true, normalHint: [1, 0, 0] });

    for (const [idx, fx] of frameXs.entries()) {
        const tag = frameTags[idx];
        const fGroup = makeGroup(`bench_frame_${tag}_grp`);
        fGroup.position.set(fx, 0, 0);

        const frontLeg = markNamedPart(makeMesh(`bench_leg_front_${tag}`, frontLegGeo, matIron));
        const rearLeg = markNamedPart(makeMesh(`bench_leg_rear_${tag}`, rearLegGeo, matIron));
        const cradle = markNamedPart(makeMesh(`bench_cradle_${tag}`, seatCradleGeo, matIron));
        const arch = makeMesh(`bench_leg_arch_${tag}`, legArchGeo, matIron);
        const scroll = makeMesh(`bench_scroll_ring_${tag}`, scrollRingGeo, matBrass);
        fGroup.add(frontLeg, rearLeg, cradle, arch, scroll);

        for (const [fzTag, fz] of [['f', 0.222 * S], ['b', -0.238 * S]]) {
            const pad = makeMesh(`bench_foot_pad_${tag}_${fzTag}`, rubberPadGeo, matRubber);
            pad.position.set(0, 0.005 * S, fz);
            const plate = makeMesh(`bench_foot_plate_${tag}_${fzTag}`, footPlateGeo, matIron);
            plate.position.set(0, 0.018 * S, fz);
            const boltF = makeMesh(`bench_anchor_${tag}_${fzTag}_a`, anchorBoltGeo, matBrass);
            boltF.position.set(0, 0.025 * S, fz + 0.036 * S);
            const boltB = makeMesh(`bench_anchor_${tag}_${fzTag}_b`, anchorBoltGeo, matBrass);
            boltB.position.set(0, 0.025 * S, fz - 0.036 * S);
            fGroup.add(pad, plate, boltF, boltB);
        }
        animGroup.add(fGroup);
    }

    const railSpan = halfFrameX * 2 + 0.03 * S;
    const frontTie = markNamedPart(makeMesh('bench_front_stretcher', bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.034 * S, 0.032 * S, 0.006 * S, 1, 2.5)), matIron));
    frontTie.position.set(0, L.seatH - 0.062 * S, 0.145 * S);
    const rearTie = markNamedPart(makeMesh('bench_rear_stretcher', bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.034 * S, 0.032 * S, 0.006 * S, 1, 2.5)), matIron));
    rearTie.position.set(0, L.seatH - 0.068 * S, -0.155 * S);
    const lowerCrossbar = markNamedPart(makeMesh('bench_lower_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.5)), matIron));
    lowerCrossbar.position.set(0, 0.185 * S, -0.195 * S);
    animGroup.add(frontTie, rearTie, lowerCrossbar);

    makeStrutBetween('bench_under_brace_l', [halfFrameX, 0.185 * S, -0.195 * S], [0, L.seatH - 0.066 * S, -0.155 * S], L.rBrace, matIron, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('bench_under_brace_r', [-halfFrameX, 0.185 * S, -0.195 * S], [0, L.seatH - 0.066 * S, -0.155 * S], L.rBrace, matIron, { parent: animGroup, embed: 0.018 * S });

    const ledHousingW = Math.max(0.60 * S, railSpan - 0.16 * S);
    const ledHousing = markNamedPart(makeMesh('bench_led_housing', makeRecessedPanel(ledHousingW, 0.024 * S, 0.044 * S, 0.008 * S, 0.014 * S, 0.004 * S, { upAxis: '-y' }), matIron));
    ledHousing.position.set(0, L.seatH - 0.088 * S, 0.075 * S);
    const ledBar = markNamedPart(makeMesh('bench_led_courtesy_strip', makeRoundedBox(ledHousingW - 0.024 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.4), matGlow, false));
    ledBar.position.set(0, L.seatH - 0.094 * S, 0.075 * S);
    animGroup.add(ledHousing, ledBar);

    const seatProfile = [
        { z: 0.195 * S, y: L.seatH - 0.006 * S, tiltX: 0.14, dark: true },
        { z: 0.102 * S, y: L.seatH + 0.002 * S, tiltX: 0.03, dark: false },
        { z: 0.008 * S, y: L.seatH - 0.002 * S, tiltX: -0.02, dark: false },
        { z: -0.086 * S, y: L.seatH - 0.008 * S, tiltX: -0.05, dark: false },
        { z: -0.180 * S, y: L.seatH - 0.012 * S, tiltX: -0.07, dark: true }
    ];

    const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatD, 0.010 * S, 2, smoothVal));
    for (const [si, sp] of seatProfile.entries()) {
        const microTilt = (rand() - 0.5) * 0.012;
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${si}`, seatSlatGeo, sp.dark ? matWoodDark : matWood));
        slat.position.set(0, sp.y - L.slatThick * 0.5, sp.z);
        slat.rotation.set(sp.tiltX + microTilt, 0, (rand() - 0.5) * 0.004);
        animGroup.add(slat);

        for (const [fi, fx] of frameXs.entries()) {
            const bolt = makeMesh(`bench_seat_bolt_${si}_${frameTags[fi]}`, boltGeo, matBrass);
            bolt.position.set(fx, sp.y - 0.001 * S, sp.z);
            bolt.rotation.x = sp.tiltX;
            animGroup.add(bolt);
        }
    }

    const plaqueW = 0.24 * S;
    const plaqueH = 0.078 * S;
    const plaqueD = 0.014 * S;

    if (hasBackrest) {
        const stanchionPts = [
            [-0.192 * S, L.seatH - 0.058 * S],
            [-0.245 * S, L.seatH - 0.058 * S],
            [-0.312 * S, L.backTopY - 0.018 * S],
            [-0.274 * S, L.backTopY - 0.012 * S]
        ];
        const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, L.frameThick * 0.88, 0.005 * S, {
            axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2
        }));

        for (const [fi, fx] of frameXs.entries()) {
            const stanchion = markNamedPart(makeMesh(`bench_back_stanchion_${frameTags[fi]}`, stanchionGeo, matIron));
            stanchion.position.set(fx, 0, 0);
            animGroup.add(stanchion);
        }
        stanchionGeo.dispose();

        const backBaseY = L.seatH + 0.070 * S;
        const backBaseZ = -0.222 * S;
        const backGroup = makeGroup('bench_backrest_assembly');
        backGroup.position.set(0, backBaseY, backBaseZ);
        backGroup.rotation.x = -L.backTiltRad;
        animGroup.add(backGroup);

        const backSlatHeights = [
            { y: 0.052 * S, h: L.backSlatH * 0.92, dark: false },
            { y: 0.168 * S, h: L.backSlatH * 0.96, dark: false },
            { y: 0.292 * S, h: L.backSlatH * 1.18, dark: true }
        ];

        let topBackSlatMesh = null;
        for (const [bi, bs] of backSlatHeights.entries()) {
            const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, bs.h, L.slatThick, 0.010 * S, 2, smoothVal));
            const bSlat = markNamedPart(makeMesh(`bench_back_slat_${bi}`, bGeo, bs.dark ? matWoodDark : matWood));
            bSlat.position.set(0, bs.y, 0.014 * S);
            bSlat.rotation.z = (rand() - 0.5) * 0.004;
            backGroup.add(bSlat);
            bGeo.dispose();
            if (bi === 2) topBackSlatMesh = bSlat;

            for (const [fi, fx] of frameXs.entries()) {
                const boltF = makeMesh(`bench_back_bolt_${bi}_${frameTags[fi]}`, boltGeo, matBrass);
                boltF.position.set(fx, bs.y, 0.014 * S + L.slatThick * 0.5 - 0.001 * S);
                boltF.rotation.x = Math.PI * 0.5;
                const boltB = makeMesh(`bench_back_nut_${bi}_${frameTags[fi]}`, boltGeo, matBrass);
                boltB.position.set(fx, bs.y, -0.022 * S);
                boltB.rotation.x = -Math.PI * 0.5;
                backGroup.add(boltF, boltB);
            }
        }

        const rearSpineW = Math.min(0.68 * S, halfFrameX * 1.15);
        makeStrutBetween('bench_back_xbrace_a', [-rearSpineW, 0.04 * S, -0.014 * S], [rearSpineW, 0.29 * S, -0.014 * S], L.rBrace * 0.85, matIron, { parent: backGroup, embed: 0.012 * S });
        makeStrutBetween('bench_back_xbrace_b', [rearSpineW, 0.04 * S, -0.014 * S], [-rearSpineW, 0.29 * S, -0.014 * S], L.rBrace * 0.85, matIron, { parent: backGroup, embed: 0.012 * S });
        const rearMedallion = makeMesh('bench_back_center_medallion', makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.036 * S, 0.010 * S], [0.026 * S, 0.018 * S], [0, 0.020 * S]
        ], 12), matBrass);
        rearMedallion.position.set(0, 0.165 * S, -0.016 * S);
        rearMedallion.rotation.x = -Math.PI * 0.5;
        backGroup.add(rearMedallion);

        const plaqueFrame = markNamedPart(makeMesh('bench_civic_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.004 * S, 1, 2.5)), matBrass));
        plaqueFrame.position.set(0, 0.292 * S, 0.014 * S + L.slatThick * 0.5 + plaqueD * 0.5 - 0.002 * S);
        backGroup.add(plaqueFrame);
        if (topBackSlatMesh) {
            mountSurfaceDecal('bench_civic_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW - 0.016 * S, plaqueH - 0.014 * S], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backGroup
            });
        }
    } else {
        const plaqueFrame = markNamedPart(makeMesh('bench_civic_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH * 0.82, plaqueD, 0.004 * S, 1, 2.5)), matBrass));
        mountOnBounds(plaqueFrame, frontTie, '+z', 0.002 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('bench_civic_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW - 0.016 * S, plaqueH * 0.82 - 0.014 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    if (hasArmrests) {
        const armPts = hasBackrest
            ? [
                [0, L.seatH - 0.030 * S, 0.205 * S],
                [0, L.armTopY - 0.045 * S, 0.215 * S],
                [0, L.armTopY, 0.155 * S],
                [0, L.armTopY, -0.145 * S],
                [0, L.armTopY - 0.008 * S, -0.258 * S]
            ]
            : [
                [0, L.seatH - 0.030 * S, 0.205 * S],
                [0, L.armTopY - 0.045 * S, 0.205 * S],
                [0, L.armTopY, 0.145 * S],
                [0, L.armTopY, -0.145 * S],
                [0, L.armTopY - 0.045 * S, -0.205 * S],
                [0, L.seatH - 0.030 * S, -0.205 * S]
            ];
        const armLoopGeo = makeTaperedTube(armPts, L.rArmTube, 18, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
        const armPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.275 * S, 0.008 * S, 2, smoothVal));

        for (const [fi, fx] of frameXs.entries()) {
            const tag = frameTags[fi];
            const armMesh = markNamedPart(makeMesh(`bench_armrest_${tag}`, armLoopGeo, matIron));
            armMesh.position.set(fx, 0, 0);
            const armPad = makeMesh(`bench_arm_pad_${tag}`, armPadGeo, matWoodDark);
            armPad.position.set(fx, L.armTopY + 0.016 * S, 0.005 * S);
            animGroup.add(armMesh, armPad);
        }
        armLoopGeo.dispose();
        armPadGeo.dispose();
    }

    const bagHookGeo = makeTaperedTube([
        [0, 0, 0],
        [-0.038 * S, -0.008 * S, 0],
        [-0.056 * S, -0.034 * S, 0],
        [-0.042 * S, -0.058 * S, 0],
        [-0.020 * S, -0.052 * S, 0]
    ], [0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S, 0.006 * S], 12, 6, { normalHint: [0, 0, 1] });
    const bagHookR = markNamedPart(makeMesh('bench_bag_hook_r', bagHookGeo, matBrass));
    bagHookR.position.set(-halfFrameX - L.frameThick * 0.40, L.seatH - 0.055 * S, 0.145 * S);
    animGroup.add(bagHookR);

    boltGeo.dispose();
    anchorBoltGeo.dispose();
    frontLegGeo.dispose();
    rearLegGeo.dispose();
    seatCradleGeo.dispose();
    footPlateGeo.dispose();
    rubberPadGeo.dispose();
    legArchGeo.dispose();
    scrollRingGeo.dispose();
    seatSlatGeo.dispose();
    bagHookGeo.dispose();

    addSocket('seat_point', animGroup, [0, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [L.benchW * 0.25, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [-L.benchW * 0.25, L.seatH, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('bag_hook_r', animGroup, [-halfFrameX - 0.068 * S, L.seatH - 0.105 * S, 0.145 * S], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_bench_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatH * 0.52, -0.01 * S],
        halfExtents: [L.benchW * 0.5, L.seatH * 0.52, 0.275 * S],
        layer: 'prop'
    });
    if (hasBackrest) {
        addCollider({
            name: 'col_bench_back',
            type: 'box',
            parentNode: animGroup,
            center: [0, (L.seatH + L.backTopY) * 0.5, -0.255 * S],
            rot: [-L.backTiltRad, 0, 0],
            halfExtents: [L.benchW * 0.5, (L.backTopY - L.seatH) * 0.52, 0.045 * S],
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
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}