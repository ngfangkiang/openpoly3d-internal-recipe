// Asset: train_station_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Heritage cast-iron & contoured hardwood railway platform bench with optional illuminated station plaque.
// Ergonomic 0.45m seat height, continuous under-seat stretcher beams, 4-view detail, and localized night lamp.

export const meta = {
    id: 'train_station_bench',
    name: 'Train Station Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['seating_bench', 'public_transit_furniture', 'surface_placement'],
    sceneTags: ['bench', 'train_station', 'railway', 'seating', 'furniture', 'cast_iron', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'heritage_oak',
            options: ['heritage_oak', 'metro_steel', 'victorian_green']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.40, max: 2.20, step: 0.20 },
        hasStationPlaque: { type: 'boolean', group: 'structure', default: true },
        hasCenterArmrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Heritage Oak Platform',
            values: {
                colorway: 'heritage_oak',
                accentColor: '',
                widthSpan: 1.80,
                hasStationPlaque: true,
                hasCenterArmrest: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Metro Bench',
            values: {
                colorway: 'metro_steel',
                accentColor: '',
                widthSpan: 1.40,
                hasStationPlaque: false,
                hasCenterArmrest: false,
                nightMode: false,
                scale: 0.90
            }
        },
        grand_max: {
            label: 'Grand Victorian Concourse',
            values: {
                colorway: 'victorian_green',
                accentColor: '',
                widthSpan: 2.20,
                hasStationPlaque: true,
                hasCenterArmrest: true,
                nightMode: false,
                scale: 1.10
            }
        },
        night_or_state: {
            label: 'Night Express Wait',
            values: {
                colorway: 'heritage_oak',
                accentColor: '#FF9E2C',
                widthSpan: 1.80,
                hasStationPlaque: true,
                hasCenterArmrest: false,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Open Metro Divider',
            values: {
                colorway: 'metro_steel',
                accentColor: '#00E5FF',
                widthSpan: 2.00,
                hasStationPlaque: false,
                hasCenterArmrest: true,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'station_departure_board',
        'vintage_platform_lamp',
        'railway_ticket_kiosk',
        'heritage_luggage_trolley'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'metro_steel', 'victorian_green'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.40, 2.20, 1.80);
    const hasStationPlaque = options.hasStationPlaque !== undefined ? Boolean(options.hasStationPlaque) : true;
    const hasCenterArmrest = options.hasCenterArmrest !== undefined ? Boolean(options.hasCenterArmrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway,
        accentColor,
        widthSpan,
        hasStationPlaque,
        hasCenterArmrest,
        nightMode,
        scale: S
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
        heritage_oak: {
            wood: '#9C6B3F',
            iron: '#363D47',
            brass: '#D4A24C',
            pad: '#2A2E35',
            plaqueBg: '#1F3A52',
            glow: '#FF9E2C'
        },
        metro_steel: {
            wood: '#B89B78',
            iron: '#546070',
            brass: '#C4D0DC',
            pad: '#2E333B',
            plaqueBg: '#1C2A3A',
            glow: '#00E5FF'
        },
        victorian_green: {
            wood: '#7A4E2B',
            iron: '#244A3A',
            brass: '#DFB054',
            pad: '#252A28',
            plaqueBg: '#18382B',
            glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        benchD: 0.64 * S,
        seatY: 0.45 * S,
        seatD: 0.44 * S,
        armY: 0.66 * S,
        backTopY: 0.94 * S,
        frameInsetX: 0.11 * S,
        frontLegZ: 0.23 * S,
        rearLegZ: -0.23 * S,
        slatThick: 0.028 * S,
        slatW: 0.072 * S,
        plaqueW: Math.min(0.86, widthSpan * 0.46) * S,
        plaqueH: 0.22 * S,
        plaqueD: 0.044 * S,
        plaqueCenterY: 1.07 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4),
        bevelSeg: roleProfile.bevelSegments || 2,
        hasStationPlaque,
        hasCenterArmrest
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'secondary_trim', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matPad = makeMat('mat_bench_pad', 'stone_mineral', {
        color: pal.pad,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueFront = makeCanvasDecal('mat_station_plaque_front', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = 'rgba(255,246,229,0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CENTRAL STATION  ·  PLATFORM 04', w * 0.5, h * 0.34, w - 64);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('EXPRESS LINE', w * 0.5, h * 0.68, w - 64);
    }, {
        width: 512,
        height: 192,
        transparent: false,
        roughness: 0.32,
        metalness: 0.08
    });

    const matPlaqueBack = makeCanvasDecal('mat_station_plaque_back', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 7;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RAILWAY HERITAGE', w * 0.5, h * 0.42, w - 64);
        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('TRACK 04  ·  EST. 1898', w * 0.5, h * 0.72, w - 64);
    }, {
        width: 512,
        height: 192,
        transparent: false,
        roughness: 0.36,
        metalness: 0.08
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_pad) matByName.mat_bench_pad.color.set(p.pad);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(g);
            setDayEmissive(matByName.mat_bench_glow, g, 0.20);
            setNightEmissive(matByName.mat_bench_glow, g, 1.65);
        }
    });

    const sideFrameX = L.benchW * 0.5 - L.frameInsetX;
    const rBoltHead = 0.011 * S;
    const footPadGeo = makeRoundedBox(0.082 * S, 0.016 * S, 0.115 * S, 0.006 * S, 1, L.smooth);
    const footFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.102 * S, 0.008 * S, 2, L.smooth));
    const boltGeo = new THREE.CylinderGeometry(rBoltHead, rBoltHead * 1.12, 0.014 * S, 6);
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.020 * S, 0.012 * S],
        [0.011 * S, 0.022 * S],
        [0.022 * S, 0.044 * S],
        [0.014 * S, 0.062 * S],
        [0, 0.072 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * sideFrameX;

        // Ground-anchored front & rear cast-iron feet with anti-slip rubber pads + brass floor bolts
        for (const [fTag, fz] of [['f', L.frontLegZ], ['b', L.rearLegZ]]) {
            const pad = makeMesh(`bench_pad_${tag}_${fTag}`, footPadGeo, matPad);
            pad.position.set(fx, 0.008 * S, fz);
            const flange = markNamedPart(makeMesh(`bench_foot_${tag}_${fTag}`, footFlangeGeo, matIron));
            flange.position.set(fx, 0.025 * S, fz);
            const anchorBolt = makeMesh(`bench_floor_bolt_${tag}_${fTag}`, boltGeo, matBrass);
            anchorBolt.position.set(fx, 0.040 * S, fz + (fTag === 'f' ? 0.026 * S : -0.026 * S));
            animGroup.add(pad, flange, anchorBolt);
        }

        // Front swept cast-iron leg rising into curved armrest and joining reclined backrest spine
        const armLoopPts = [
            [fx, 0.022 * S, L.frontLegZ],
            [fx, 0.22 * S, L.frontLegZ - 0.018 * S],
            [fx, L.seatY - 0.03 * S, L.frontLegZ - 0.010 * S],
            [fx, L.armY - 0.04 * S, L.frontLegZ + 0.008 * S],
            [fx, L.armY, L.frontLegZ - 0.05 * S],
            [fx, L.armY, 0.02 * S],
            [fx, L.armY - 0.015 * S, -0.17 * S]
        ];
        const armLoopGeo = makeTaperedTube(armLoopPts, [0.026 * S, 0.022 * S, 0.024 * S, 0.022 * S, 0.026 * S, 0.025 * S, 0.022 * S], 22, 8, {
            profile: 'd_trim',
            aspect: 1.25,
            normalHint: [sgn, 0, 0]
        });
        const armLoop = markNamedPart(makeMesh(`bench_side_frame_${tag}`, armLoopGeo, matIron));
        animGroup.add(armLoop);

        // Brass comfort cap along top of side armrest
        const armCap = makeMesh(`bench_arm_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.018 * S, 0.34 * S, 0.008 * S, 2, L.smooth)), matBrass);
        armCap.position.set(fx, L.armY + 0.018 * S, 0.02 * S);
        animGroup.add(armCap);

        // Rear reclined cast-iron stanchion from rear foot up to backrest top
        const backSpinePts = [
            [fx, 0.022 * S, L.rearLegZ],
            [fx, 0.24 * S, L.rearLegZ + 0.022 * S],
            [fx, L.seatY - 0.035 * S, -0.175 * S],
            [fx, L.armY, -0.195 * S],
            [fx, L.backTopY - 0.02 * S, -0.265 * S]
        ];
        const backSpineGeo = makeTaperedTube(backSpinePts, [0.026 * S, 0.023 * S, 0.024 * S, 0.022 * S, 0.020 * S], 18, 8, {
            profile: 'd_trim',
            aspect: 1.22,
            normalHint: [sgn, 0, 0]
        });
        const backSpine = markNamedPart(makeMesh(`bench_back_stanchion_${tag}`, backSpineGeo, matIron));
        animGroup.add(backSpine);

        // Contoured cast-iron seat cradle rib supporting all seat slats
        const cradlePts = [
            [fx, L.seatY - 0.032 * S, L.frontLegZ - 0.005 * S],
            [fx, L.seatY - 0.036 * S, 0.07 * S],
            [fx, L.seatY - 0.044 * S, -0.07 * S],
            [fx, L.seatY - 0.032 * S, -0.185 * S]
        ];
        const cradleGeo = makeTaperedTube(cradlePts, 0.020 * S, 12, 8, { profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0] });
        const cradle = makeMesh(`bench_seat_cradle_${tag}`, cradleGeo, matIron);
        animGroup.add(cradle);

        // Side frame lower cross-bar & heritage medallion ring
        makeStrutBetween(
            `bench_side_bar_${tag}`,
            [fx, 0.20 * S, L.frontLegZ - 0.015 * S],
            [fx, 0.20 * S, L.rearLegZ + 0.020 * S],
            0.015 * S,
            matIron,
            { parent: animGroup, embed: 0.016 * S }
        );
        makeStrutBetween(
            `bench_side_diag_${tag}`,
            [fx, 0.20 * S, L.frontLegZ - 0.02 * S],
            [fx, L.seatY - 0.035 * S, -0.175 * S],
            0.012 * S,
            matIron,
            { parent: animGroup, embed: 0.016 * S }
        );
        const scrollRing = makeMesh(`bench_scroll_ring_${tag}`, new THREE.TorusGeometry(0.068 * S, 0.013 * S, 8, 16), matIron);
        scrollRing.rotation.y = Math.PI * 0.5;
        scrollRing.position.set(fx, 0.31 * S, 0.01 * S);
        const scrollBoss = makeMesh(`bench_scroll_boss_${tag}`, new THREE.SphereGeometry(0.022 * S, 8, 6), matBrass);
        scrollBoss.position.set(fx, 0.31 * S, 0.01 * S);
        animGroup.add(scrollRing, scrollBoss);

        // Top brass finial on each side backrest stanchion
        const topFinial = makeMesh(`bench_stanchion_finial_${tag}`, finialGeo, matBrass);
        topFinial.position.set(fx, L.backTopY - 0.015 * S, -0.265 * S);
        topFinial.rotation.x = -0.22;
        animGroup.add(topFinial);
    }

    // Continuous longitudinal under-seat structural beams & lower stretcher (guarantees center leg continuity)
    makeStrutBetween(
        'bench_underbeam_front',
        [-sideFrameX, L.seatY - 0.044 * S, 0.14 * S],
        [sideFrameX, L.seatY - 0.044 * S, 0.14 * S],
        0.018 * S,
        matIron,
        { parent: animGroup, embed: 0.020 * S }
    );
    makeStrutBetween(
        'bench_underbeam_rear',
        [-sideFrameX, L.seatY - 0.044 * S, -0.14 * S],
        [sideFrameX, L.seatY - 0.044 * S, -0.14 * S],
        0.018 * S,
        matIron,
        { parent: animGroup, embed: 0.020 * S }
    );
    makeStrutBetween(
        'bench_lower_stretcher',
        [-sideFrameX, 0.20 * S, -0.02 * S],
        [sideFrameX, 0.20 * S, -0.02 * S],
        0.016 * S,
        matIron,
        { parent: animGroup, embed: 0.020 * S }
    );

    // Center support pedestal embedded cleanly into continuous under-seat beams & lower stretcher
    for (const [cTag, cz] of [['f', 0.14 * S], ['b', -0.14 * S]]) {
        const cPad = makeMesh(`bench_center_pad_${cTag}`, footPadGeo, matPad);
        cPad.position.set(0, 0.008 * S, cz);
        const cFoot = makeMesh(`bench_center_foot_${cTag}`, footFlangeGeo, matIron);
        cFoot.position.set(0, 0.025 * S, cz);
        animGroup.add(cPad, cFoot);
        makeStrutBetween(
            `bench_center_leg_${cTag}`,
            [0, 0.025 * S, cz],
            [0, L.seatY - 0.040 * S, cz],
            [0.022 * S, 0.019 * S],
            matIron,
            { parent: animGroup, embed: 0.018 * S }
        );
    }
    makeStrutBetween(
        'bench_center_tie',
        [0, 0.20 * S, 0.14 * S],
        [0, 0.20 * S, -0.14 * S],
        0.015 * S,
        matIron,
        { parent: animGroup, embed: 0.016 * S }
    );

    const centerCradlePts = [
        [0, L.seatY - 0.032 * S, L.frontLegZ - 0.010 * S],
        [0, L.seatY - 0.036 * S, 0.07 * S],
        [0, L.seatY - 0.044 * S, -0.07 * S],
        [0, L.seatY - 0.032 * S, -0.185 * S]
    ];
    const centerCradle = makeMesh(
        'bench_center_cradle',
        makeTaperedTube(centerCradlePts, 0.018 * S, 12, 8, { profile: 'rect', aspect: 1.3, normalHint: [0, 1, 0] }),
        matIron
    );
    const centerBackSpinePts = [
        [0, L.seatY - 0.035 * S, -0.175 * S],
        [0, L.armY, -0.195 * S],
        [0, L.backTopY - 0.025 * S, -0.265 * S]
    ];
    const centerBackSpine = markNamedPart(makeMesh(
        'bench_center_back_spine',
        makeTaperedTube(centerBackSpinePts, [0.020 * S, 0.018 * S, 0.017 * S], 12, 8, { profile: 'rect', aspect: 1.25, normalHint: [0, 0, -1] }),
        matIron
    ));
    animGroup.add(centerCradle, centerBackSpine);

    // Rear diagonal spine trusses + central brass crest boss (rich back 3/4 view detail)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `bench_rear_truss_${tag}`,
            [sgn * sideFrameX, L.seatY - 0.04 * S, -0.178 * S],
            [0, L.backTopY - 0.14 * S, -0.248 * S],
            0.012 * S,
            matIron,
            { parent: animGroup, embed: 0.018 * S }
        );
    }
    const rearBoss = makeMesh('bench_rear_crest_boss', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.024 * S, 0.010 * S, 2, L.smooth)), matBrass);
    rearBoss.position.set(0, L.backTopY - 0.14 * S, -0.262 * S);
    rearBoss.rotation.x = -0.22;
    animGroup.add(rearBoss);

    // Ergonomic contoured wooden seat slats (5 slats with front waterfall roll)
    const seatSlatSpecs = [
        { z: 0.215 * S, y: L.seatY - 0.014 * S, rx: 0.24 },
        { z: 0.128 * S, y: L.seatY + 0.002 * S, rx: 0.06 },
        { z: 0.038 * S, y: L.seatY + 0.000 * S, rx: -0.02 },
        { z: -0.052 * S, y: L.seatY - 0.006 * S, rx: -0.07 },
        { z: -0.140 * S, y: L.seatY - 0.004 * S, rx: -0.10 }
    ];
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatW, 0.010 * S, L.bevelSeg, L.smooth));
    const boltXs = [-sideFrameX, 0, sideFrameX];
    for (let i = 0; i < seatSlatSpecs.length; i++) {
        const sp = seatSlatSpecs[i];
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${i + 1}`, slatGeo, matWood));
        slat.position.set(0, sp.y, sp.z);
        slat.rotation.set(sp.rx, (rand() - 0.5) * 0.006, (rand() - 0.5) * 0.004);
        animGroup.add(slat);
        if (i === 0 || i === 2 || i === 4) {
            for (let bxIdx = 0; bxIdx < boltXs.length; bxIdx++) {
                const b = makeMesh(`bench_seat_bolt_${i + 1}_${bxIdx + 1}`, boltGeo, matBrass);
                b.position.set(boltXs[bxIdx], sp.y + L.slatThick * 0.5 + 0.002 * S, sp.z);
                b.rotation.x = sp.rx;
                animGroup.add(b);
            }
        }
    }

    // Reclined contoured wooden backrest slats (4 slats)
    const backSlatSpecs = [
        { y: 0.57 * S, z: -0.178 * S, rx: -0.19 },
        { y: 0.675 * S, z: -0.200 * S, rx: -0.21 },
        { y: 0.780 * S, z: -0.222 * S, rx: -0.22 },
        { y: 0.885 * S, z: -0.244 * S, rx: -0.23 }
    ];
    const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.02 * S, L.slatW * 1.06, L.slatThick, 0.010 * S, L.bevelSeg, L.smooth));
    for (let i = 0; i < backSlatSpecs.length; i++) {
        const sp = backSlatSpecs[i];
        const slat = markNamedPart(makeMesh(`bench_back_slat_${i + 1}`, backSlatGeo, matWood));
        slat.position.set(0, sp.y, sp.z);
        slat.rotation.set(sp.rx, (rand() - 0.5) * 0.005, (rand() - 0.5) * 0.004);
        animGroup.add(slat);
        if (i === 0 || i === 3) {
            for (let bxIdx = 0; bxIdx < boltXs.length; bxIdx++) {
                const b = makeMesh(`bench_back_bolt_${i + 1}_${bxIdx + 1}`, boltGeo, matBrass);
                b.position.set(boltXs[bxIdx], sp.y, sp.z + L.slatThick * 0.5 + 0.003 * S);
                b.rotation.x = Math.PI * 0.5 + sp.rx;
                animGroup.add(b);
            }
        }
    }

    // Optional sculpted center divider armrest
    if (L.hasCenterArmrest) {
        const centerArmPts = [
            [0, L.seatY - 0.02 * S, 0.16 * S],
            [0, L.armY - 0.03 * S, 0.17 * S],
            [0, L.armY, 0.08 * S],
            [0, L.armY, -0.08 * S],
            [0, L.armY - 0.01 * S, -0.195 * S]
        ];
        const centerArm = markNamedPart(makeMesh(
            'bench_center_armrest',
            makeTaperedTube(centerArmPts, [0.020 * S, 0.022 * S, 0.024 * S, 0.023 * S, 0.020 * S], 18, 8, {
                profile: 'd_trim',
                aspect: 1.2,
                normalHint: [1, 0, 0]
            }),
            matIron
        ));
        const centerCap = makeMesh('bench_center_arm_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.018 * S, 0.28 * S, 0.008 * S, 2, L.smooth)), matBrass);
        centerCap.position.set(0, L.armY + 0.018 * S, 0.01 * S);
        animGroup.add(centerArm, centerCap);
    }

    // Optional heritage station timetable plaque + localized overhead reading lamp
    if (L.hasStationPlaque) {
        const plaqueZ = -0.268 * S;
        const postOffsetX = L.plaqueW * 0.36;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(
                `bench_plaque_post_${tag}`,
                [sgn * postOffsetX, L.backTopY - 0.12 * S, -0.244 * S],
                [sgn * postOffsetX, L.plaqueCenterY - L.plaqueH * 0.42, plaqueZ],
                0.015 * S,
                matIron,
                { parent: animGroup, embed: 0.022 * S }
            );
            const pFinial = makeMesh(`bench_plaque_finial_${tag}`, finialGeo, matBrass);
            pFinial.position.set(sgn * (L.plaqueW * 0.48), L.plaqueCenterY + L.plaqueH * 0.50, plaqueZ);
            animGroup.add(pFinial);
        }

        const plaqueFrame = markNamedPart(makeMesh(
            'bench_station_plaque_frame',
            makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.020 * S, 0.012 * S, 0.006 * S, { face: '+z' }),
            matIron
        ));
        plaqueFrame.position.set(0, L.plaqueCenterY, plaqueZ);
        animGroup.add(plaqueFrame);

        const plaqueCrest = makeMesh(
            'bench_station_plaque_crest',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW + 0.036 * S, 0.026 * S, L.plaqueD + 0.024 * S, 0.009 * S, 2, L.smooth)),
            matBrass
        );
        plaqueCrest.position.set(0, L.plaqueCenterY + L.plaqueH * 0.5 + 0.010 * S, plaqueZ);
        animGroup.add(plaqueCrest);

        // Front & rear enamel sign decals mounted cleanly inside recessed bay / rear face
        mountSurfaceDecal('bench_plaque_decal_front', plaqueFrame, matPlaqueFront, [L.plaqueW - 0.048 * S, L.plaqueH - 0.048 * S], {
            face: '+z',
            insideRecess: true,
            recessDepth: 0.012 * S,
            surfaceOffset: 0.004 * S
        });
        mountSurfaceDecal('bench_plaque_decal_back', plaqueFrame, matPlaqueBack, [L.plaqueW - 0.064 * S, L.plaqueH - 0.056 * S], {
            face: '-z',
            surfaceOffset: 0.0045 * S
        });

        // Localized brass hooded reading lamp above front enamel plaque (<= 5% surface area emissive)
        const lampY = L.plaqueCenterY + L.plaqueH * 0.5 + 0.004 * S;
        const lampZ = plaqueZ + L.plaqueD * 0.5 + 0.046 * S;
        makeStrutBetween('bench_lamp_arm_l', [-L.plaqueW * 0.24, lampY + 0.006 * S, plaqueZ], [-L.plaqueW * 0.24, lampY, lampZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('bench_lamp_arm_r', [L.plaqueW * 0.24, lampY + 0.006 * S, plaqueZ], [L.plaqueW * 0.24, lampY, lampZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });
        const lampHood = markNamedPart(makeMesh(
            'bench_plaque_lamp_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.62, 0.024 * S, 0.042 * S, 0.009 * S, 2, L.smooth)),
            matBrass
        ));
        lampHood.position.set(0, lampY + 0.004 * S, lampZ);
        lampHood.rotation.x = 0.28;
        const lampCore = makeMesh(
            'bench_plaque_lamp_core',
            makeRoundedBox(L.plaqueW * 0.54, 0.012 * S, 0.022 * S, 0.005 * S, 1, 2.4),
            matGlow,
            false
        );
        lampCore.position.set(0, lampY - 0.007 * S, lampZ - 0.003 * S);
        lampCore.rotation.x = 0.28;
        animGroup.add(lampHood, lampCore);
    }

    footPadGeo.dispose();
    footFlangeGeo.dispose();
    boltGeo.dispose();
    finialGeo.dispose();
    slatGeo.dispose();
    backSlatGeo.dispose();

    // Ergonomic seating sockets (seat_point.y === 0.45 * S)
    addSocket('seat_point', animGroup, [-L.benchW * 0.24, L.seatY, 0.03 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.24, L.seatY, 0.03 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });

    // Analytical physics colliders (2-box ergonomic L-envelope)
    addCollider({
        name: 'col_bench_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatY * 0.52, 0.01 * S],
        halfExtents: [L.benchW * 0.51, L.seatY * 0.52, L.benchD * 0.48],
        layer: 'prop'
    });
    const backColTopY = L.hasStationPlaque ? L.plaqueCenterY + L.plaqueH * 0.55 : L.backTopY + 0.04 * S;
    const backColBotY = L.seatY;
    addCollider({
        name: 'col_bench_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, (backColTopY + backColBotY) * 0.5, -0.23 * S],
        halfExtents: [L.benchW * 0.50, (backColTopY - backColBotY) * 0.5, 0.08 * S],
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