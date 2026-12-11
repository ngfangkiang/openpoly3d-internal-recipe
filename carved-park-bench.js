// Asset: carved_park_bench | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'carved_park_bench',
    name: 'Carved Park Bench',
    pack: 'school_campus',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'campus_courtyard', 'botanical_park_fixture'],
    sceneTags: ['bench', 'park', 'carved', 'wood', 'cast_iron', 'campus', 'garden', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_iron', options: ['cedar_iron', 'oak_verdigris', 'mahogany_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.00, step: 0.15 },
        carvingStyle: { type: 'select', group: 'structure', default: 'floral_crest', options: ['floral_crest', 'arch_lattice', 'classic_slat'] },
        hasSideLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Floral Park Bench',
            values: { colorway: 'cedar_iron', accentColor: '', widthSpan: 1.65, carvingStyle: 'floral_crest', hasSideLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Garden Slat Bench',
            values: { colorway: 'oak_verdigris', accentColor: '', widthSpan: 1.30, carvingStyle: 'classic_slat', hasSideLantern: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Boulevard Estate Bench',
            values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 2.00, carvingStyle: 'floral_crest', hasSideLantern: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Lantern-Lit Evening Bench',
            values: { colorway: 'cedar_iron', accentColor: '#FF9E2C', widthSpan: 1.65, carvingStyle: 'arch_lattice', hasSideLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Verdigris Arch-Lattice Bench',
            values: { colorway: 'oak_verdigris', accentColor: '#66E0C2', widthSpan: 1.80, carvingStyle: 'arch_lattice', hasSideLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['campus_wrought_lamppost', 'carved_park_planter', 'courtyard_stone_fountain', 'botanical_info_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, cloneGeoSafe,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountOnBounds, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_iron', 'oak_verdigris', 'mahogany_brass'], 'cedar_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 2.00, 1.65);
    const carvingStyle = pick(options.carvingStyle, ['floral_crest', 'arch_lattice', 'classic_slat'], 'floral_crest');
    const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, carvingStyle, hasSideLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_iron: { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', glass: '#B9E2F5', glow: '#FF9E2C' },
        oak_verdigris: { wood: '#B89362', woodDark: '#7D603B', iron: '#3F635B', brass: '#C9B178', glass: '#CBEAF0', glow: '#FFE29A' },
        mahogany_brass: { wood: '#723A2A', woodDark: '#4D2318', iron: '#2C3038', brass: '#DFB054', glass: '#D8ECFA', glow: '#FFB14A' }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        halfW: widthSpan * 0.5 * S,
        frameInsetX: 0.08 * S,
        frameX: (widthSpan * 0.5 - 0.08) * S,
        seatY: 0.45 * S,
        seatD: 0.50 * S,
        armY: 0.65 * S,
        backH: 0.50 * S,
        backTilt: -0.20,
        backBaseY: 0.455 * S,
        backBaseZ: -0.195 * S,
        slatThick: 0.032 * S,
        slatW: 0.095 * S,
        frameThick: 0.044 * S,
        apronH: 0.072 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_bench_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2C1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BD6A';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        for (const cx of [48, w - 48]) {
            for (const cy of [48, h - 48]) {
                ctx.fillStyle = '#E6BD6A';
                ctx.beginPath();
                ctx.arc(cx, cy, 7, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.fillStyle = '#F5DC9C';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOTANICAL WALK', w * 0.5, h * 0.40, w - 96);
        ctx.font = '600 22px Georgia, serif';
        ctx.fillStyle = '#DFB664';
        ctx.fillText('EST. 1924 · HERITAGE GROVE', w * 0.5, h * 0.68, w - 108);
    }, { width: 512, height: 224, roughness: 0.30, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.65);
        }
    });

    const cosT = Math.cos(Math.abs(L.backTilt));
    const sinT = Math.sin(Math.abs(L.backTilt));
    const backTopY = L.backBaseY + L.backH * cosT;
    const backTopZ = L.backBaseZ - L.backH * sinT;

    const frontLegPts = [
        [0.165 * S, 0.014 * S], [0.228 * S, 0.014 * S],
        [0.214 * S, 0.16 * S], [0.226 * S, 0.34 * S],
        [0.218 * S, L.armY - 0.018 * S], [0.162 * S, L.armY - 0.018 * S],
        [0.168 * S, 0.34 * S], [0.156 * S, 0.16 * S]
    ];
    const rearLegPts = [
        [-0.245 * S, 0.014 * S], [-0.182 * S, 0.014 * S],
        [-0.166 * S, 0.22 * S], [-0.174 * S, L.seatY],
        [backTopZ + 0.026 * S, backTopY - 0.02 * S],
        [backTopZ - 0.032 * S, backTopY - 0.02 * S],
        [-0.236 * S, L.seatY], [-0.232 * S, 0.22 * S]
    ];
    const cradlePts = [
        [-0.215 * S, L.seatY - 0.072 * S], [0.205 * S, L.seatY - 0.072 * S],
        [0.215 * S, L.seatY - 0.022 * S], [0.06 * S, L.seatY - 0.012 * S],
        [-0.08 * S, L.seatY - 0.018 * S], [-0.205 * S, L.seatY - 0.008 * S]
    ];

    const frontLegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontLegPts, L.frameThick, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const rearLegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearLegPts, L.frameThick, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, L.frameThick * 0.86, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.024 * S, 0.105 * S, 0.008 * S, 2, L.smooth));
    const boltGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0.006 * S, 0.013 * S], [0, 0.014 * S]], 8);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.012 * S], [0.016 * S, 0.026 * S],
        [0.026 * S, 0.048 * S], [0.020 * S, 0.072 * S], [0.008 * S, 0.092 * S], [0, 0.098 * S]
    ], 12);
    const scrollTubePts = [
        [0, L.armY - 0.026 * S, 0.175 * S], [0, L.armY - 0.075 * S, 0.135 * S],
        [0, L.seatY + 0.055 * S, 0.055 * S], [0, L.seatY + 0.028 * S, -0.055 * S],
        [0, L.seatY + 0.095 * S, -0.145 * S], [0, L.armY - 0.032 * S, -0.205 * S]
    ];
    const scrollGeo = makeTaperedTube(scrollTubePts, [0.014 * S, 0.011 * S, 0.010 * S, 0.011 * S, 0.013 * S, 0.014 * S], 18, 8, { profile: 'rect' });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameX;

        const legF = markNamedPart(makeMesh(`bench_leg_front_${tag}`, cloneGeoSafe(frontLegGeo), matIron));
        legF.position.set(fx, 0, 0);
        const legR = markNamedPart(makeMesh(`bench_leg_rear_${tag}`, cloneGeoSafe(rearLegGeo), matIron));
        legR.position.set(fx, 0, 0);
        const cradle = makeMesh(`bench_cradle_${tag}`, cloneGeoSafe(cradleGeo), matIron);
        cradle.position.set(fx, 0, 0);
        const scroll = makeMesh(`bench_arm_scroll_${tag}`, cloneGeoSafe(scrollGeo), matIron);
        scroll.position.set(fx, 0, 0);

        const armCap = markNamedPart(makeMesh(`bench_armrest_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.038 * S, 0.49 * S, 0.014 * S, 2, L.smooth)), matWoodDark));
        armCap.position.set(fx, L.armY, -0.01 * S);

        const armKnob = makeMesh(`bench_arm_knob_${tag}`, makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.026 * S, 0.014 * S], [0.019 * S, 0.032 * S], [0, 0.036 * S]
        ], 10), matBrass);
        armKnob.rotation.x = Math.PI * 0.5;
        armKnob.position.set(fx, L.armY, 0.232 * S);

        const postFinial = makeMesh(`bench_post_finial_${tag}`, cloneGeoSafe(finialGeo), matBrass);
        postFinial.position.set(fx, backTopY - 0.026 * S, backTopZ - 0.002 * S);
        postFinial.rotation.x = L.backTilt;

        animGroup.add(legF, legR, cradle, scroll, armCap, armKnob, postFinial);

        for (const [fTag, fz] of [['f', 0.196 * S], ['r', -0.214 * S]]) {
            const pad = makeMesh(`bench_foot_pad_${tag}_${fTag}`, cloneGeoSafe(footPadGeo), matIron);
            pad.position.set(fx, 0.012 * S, fz);
            const fBolt = makeMesh(`bench_foot_bolt_${tag}_${fTag}`, cloneGeoSafe(boltGeo), matBrass);
            fBolt.position.set(fx, 0.022 * S, fz + (fTag === 'f' ? 0.032 : -0.032) * S);
            animGroup.add(pad, fBolt);
        }

        makeStrutBetween(
            `bench_side_stretcher_${tag}`,
            [fx, 0.155 * S, -0.205 * S], [fx, 0.155 * S, 0.192 * S],
            0.013 * S, matIron, { parent: animGroup, embed: 0.018 * S }
        );
    }

    frontLegGeo.dispose();
    rearLegGeo.dispose();
    cradleGeo.dispose();
    footPadGeo.dispose();
    finialGeo.dispose();
    scrollGeo.dispose();

    const apronFront = markNamedPart(makeMesh('bench_apron_front', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.14 * S, L.apronH, 0.036 * S, 0.009 * S, 2, L.smooth)), matWoodDark));
    apronFront.position.set(0, L.seatY - 0.056 * S, 0.165 * S);
    const apronRear = markNamedPart(makeMesh('bench_apron_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.14 * S, L.apronH, 0.036 * S, 0.009 * S, 2, L.smooth)), matWoodDark));
    apronRear.position.set(0, L.seatY - 0.056 * S, -0.175 * S);
    animGroup.add(apronFront, apronRear);

    makeStrutBetween('bench_cross_stretcher_lower', [-L.frameX, 0.155 * S, -0.04 * S], [L.frameX, 0.155 * S, -0.04 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `bench_brace_diag_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.frameX, 0.155 * S, -0.04 * S],
            [sgn * L.frameX * 0.42, L.seatY - 0.056 * S, -0.04 * S],
            0.011 * S, matIron, { parent: animGroup, embed: 0.018 * S }
        );
    }

    const centerRib = makeMesh('bench_center_rib', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.056 * S, 0.37 * S, 0.008 * S, 2, L.smooth)), matIron);
    centerRib.position.set(0, L.seatY - 0.044 * S, -0.005 * S);
    animGroup.add(centerRib);

    const slatConfigs = [
        { z: 0.188 * S, y: L.seatY - 0.014 * S, rx: 0.14 },
        { z: 0.072 * S, y: L.seatY - 0.002 * S, rx: 0.02 },
        { z: -0.044 * S, y: L.seatY - 0.008 * S, rx: -0.03 },
        { z: -0.156 * S, y: L.seatY - 0.004 * S, rx: -0.07 }
    ];
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatW, 0.011 * S, 2, L.smooth));
    slatConfigs.forEach((cfg, idx) => {
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${idx + 1}`, cloneGeoSafe(slatGeo), matWood));
        slat.position.set(0, cfg.y, cfg.z);
        slat.rotation.set(cfg.rx + (rand() - 0.5) * 0.012, 0, (rand() - 0.5) * 0.006);
        animGroup.add(slat);

        for (const bx of [-L.frameX, 0, L.frameX]) {
            const bTag = bx < -0.01 ? 'r' : bx > 0.01 ? 'l' : 'c';
            const bolt = makeMesh(`bench_seat_bolt_${idx + 1}_${bTag}`, cloneGeoSafe(boltGeo), matBrass);
            bolt.position.set(bx, cfg.y + L.slatThick * 0.46, cfg.z);
            bolt.rotation.x = cfg.rx;
            animGroup.add(bolt);
        }
    });
    slatGeo.dispose();

    const backAssembly = makeGroup('bench_back_assembly');
    backAssembly.position.set(0, L.backBaseY, L.backBaseZ);
    backAssembly.rotation.x = L.backTilt;
    animGroup.add(backAssembly);

    const innerBackW = L.frameX * 2 - 0.03 * S;
    const lowRailY = 0.085 * S;
    const topRailY = L.backH - 0.068 * S;

    const backLowRail = markNamedPart(makeMesh('bench_back_rail_low', bakeConvexEdgeHighlight(makeRoundedBox(innerBackW + 0.06 * S, 0.056 * S, 0.036 * S, 0.010 * S, 2, L.smooth)), matWoodDark));
    backLowRail.position.set(0, lowRailY, 0);
    const backTopRail = markNamedPart(makeMesh('bench_back_rail_top', bakeConvexEdgeHighlight(makeRoundedBox(innerBackW + 0.06 * S, 0.064 * S, 0.040 * S, 0.012 * S, 2, L.smooth)), matWoodDark));
    backTopRail.position.set(0, topRailY, 0);
    const backRearStrip = makeMesh('bench_back_rear_strap', bakeConvexEdgeHighlight(makeRoundedBox(innerBackW + 0.02 * S, 0.026 * S, 0.014 * S, 0.005 * S, 1, L.smooth)), matIron);
    backRearStrip.position.set(0, (lowRailY + topRailY) * 0.5, -0.024 * S);
    backAssembly.add(backLowRail, backTopRail, backRearStrip);

    const railSpanH = topRailY - lowRailY;
    const midY = (lowRailY + topRailY) * 0.5;

    if (carvingStyle === 'floral_crest') {
        const crestW = innerBackW * 0.44;
        const crestPts = [
            [-crestW * 0.5, 0], [-crestW * 0.36, 0.048 * S], [-crestW * 0.16, 0.072 * S],
            [0, 0.095 * S], [crestW * 0.16, 0.072 * S], [crestW * 0.36, 0.048 * S], [crestW * 0.5, 0]
        ];
        const crestMesh = markNamedPart(makeMesh('bench_carved_crest', bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 })), matWood));
        crestMesh.position.set(0, topRailY + 0.022 * S, 0);
        backAssembly.add(crestMesh);

        const medallionW = 0.42 * S;
        const medallionH = railSpanH * 0.86;
        const centerPanel = markNamedPart(makeMesh('bench_center_medallion', makeRecessedPanel(medallionW, medallionH, 0.036 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }), matWood));
        centerPanel.position.set(0, midY, 0);
        const rearMedallion = makeMesh('bench_rear_medallion', makeRecessedPanel(medallionW * 0.86, medallionH * 0.82, 0.016 * S, 0.020 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }), matWoodDark);
        rearMedallion.position.set(0, midY, -0.018 * S);
        backAssembly.add(centerPanel, rearMedallion);

        const plaqueW = medallionW * 0.72;
        const plaqueH = medallionH * 0.48;
        const plaqueFrame = markNamedPart(makeMesh('bench_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, L.smooth)), matBrass));
        mountOnBounds(plaqueFrame, centerPanel, '+z', 0.002 * S, [0, 0, 0], backAssembly);
        mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaque, [plaqueW * 0.88, plaqueH * 0.82], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backAssembly });

        const balusterGeo = makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.019 * S, railSpanH * 0.16], [0.012 * S, railSpanH * 0.34],
            [0.021 * S, railSpanH * 0.50], [0.012 * S, railSpanH * 0.66], [0.019 * S, railSpanH * 0.84],
            [0.015 * S, railSpanH], [0, railSpanH]
        ], 10);
        const sideSpan = (innerBackW - medallionW) * 0.5 - 0.05 * S;
        const perSide = Math.max(2, Math.round(sideSpan / (0.135 * S)));
        for (const sgn of [-1, 1]) {
            for (let i = 0; i < perSide; i++) {
                const t = (i + 0.5) / perSide;
                const bx = sgn * (medallionW * 0.5 + 0.03 * S + t * sideSpan);
                const bal = makeMesh(`bench_baluster_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, cloneGeoSafe(balusterGeo), matWood);
                bal.position.set(bx, lowRailY, 0);
                backAssembly.add(bal);
            }
        }
        balusterGeo.dispose();
    } else if (carvingStyle === 'arch_lattice') {
        const bayCount = Math.max(3, Math.round(innerBackW / (0.38 * S)));
        const bayW = (innerBackW - 0.06 * S) / bayCount;
        const spindleGeo = makeRoundedBox(0.028 * S, railSpanH, 0.026 * S, 0.007 * S, 2, L.smooth);
        for (let i = 0; i <= bayCount; i++) {
            const sx = -innerBackW * 0.5 + 0.03 * S + i * bayW;
            const post = makeMesh(`bench_lattice_post_${i + 1}`, cloneGeoSafe(spindleGeo), matWood);
            post.position.set(sx, midY, 0);
            backAssembly.add(post);
            if (i < bayCount) {
                const cx = sx + bayW * 0.5;
                const archPts = [
                    [sx + 0.012 * S, lowRailY + railSpanH * 0.42, 0],
                    [cx - bayW * 0.24, lowRailY + railSpanH * 0.80, 0],
                    [cx, topRailY - 0.020 * S, 0],
                    [cx + bayW * 0.24, lowRailY + railSpanH * 0.80, 0],
                    [sx + bayW - 0.012 * S, lowRailY + railSpanH * 0.42, 0]
                ];
                const arch = markNamedPart(makeMesh(`bench_lattice_arch_${i + 1}`, makeTaperedTube(archPts, 0.012 * S, 14, 8, { profile: 'rect' }), matIron));
                backAssembly.add(arch);
            }
        }
        spindleGeo.dispose();

        const plaqueW = 0.28 * S;
        const plaqueH = 0.11 * S;
        const plaqueHost = makeMesh('bench_lattice_plaque_host', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW + 0.024 * S, plaqueH + 0.020 * S, 0.032 * S, 0.008 * S, 2, L.smooth)), matWoodDark);
        plaqueHost.position.set(0, midY - 0.04 * S, 0);
        backAssembly.add(plaqueHost);
        const plaqueFrame = markNamedPart(makeMesh('bench_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.004 * S, 1, L.smooth)), matBrass));
        mountOnBounds(plaqueFrame, plaqueHost, '+z', 0.002 * S, [0, 0, 0], backAssembly);
        mountSurfaceDecal('bench_plaque_decal', plaqueFrame, matPlaque, [plaqueW * 0.88, plaqueH * 0.82], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backAssembly });
    } else {
        const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerBackW + 0.04 * S, 0.088 * S, 0.028 * S, 0.009 * S, 2, L.smooth));
        for (let i = 0; i < 3; i++) {
            const sy = lowRailY + 0.075 * S + i * 0.108 * S;
            const bSlat = markNamedPart(makeMesh(`bench_back_slat_${i + 1}`, cloneGeoSafe(backSlatGeo), matWood));
            bSlat.position.set(0, sy, 0.002 * S);
            backAssembly.add(bSlat);
            for (const bx of [-L.frameX * 0.55, L.frameX * 0.55]) {
                const rBolt = makeMesh(`bench_back_bolt_${i + 1}_${bx > 0 ? 'l' : 'r'}`, cloneGeoSafe(boltGeo), matBrass);
                rBolt.rotation.x = Math.PI * 0.5;
                rBolt.position.set(bx, sy, 0.015 * S);
                backAssembly.add(rBolt);
            }
        }
        backSlatGeo.dispose();

        const centerStrap = makeMesh('bench_back_center_strap', bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, railSpanH + 0.06 * S, 0.018 * S, 0.005 * S, 1, L.smooth)), matIron);
        centerStrap.position.set(0, midY, -0.016 * S);
        backAssembly.add(centerStrap);
    }

    boltGeo.dispose();

    if (hasSideLantern) {
        const lx = L.frameX + 0.145 * S;
        const ly = backTopY + 0.06 * S;
        const lz = backTopZ + 0.06 * S;

        const hookPts = [
            [L.frameX - 0.015 * S, backTopY - 0.14 * S, backTopZ + 0.025 * S],
            [L.frameX + 0.075 * S, backTopY - 0.04 * S, lz],
            [lx, ly + 0.11 * S, lz],
            [lx, ly + 0.075 * S, lz]
        ];
        const lanternArm = markNamedPart(makeMesh('bench_lantern_bracket', makeTaperedTube(hookPts, [0.015 * S, 0.012 * S, 0.011 * S, 0.010 * S], 16, 8, { profile: 'round' }), matIron));
        const lowerScrollPts = [
            [L.frameX - 0.015 * S, backTopY - 0.24 * S, backTopZ + 0.045 * S],
            [L.frameX + 0.055 * S, backTopY - 0.17 * S, lz],
            [L.frameX + 0.082 * S, backTopY - 0.06 * S, lz]
        ];
        const lanternBrace = makeMesh('bench_lantern_brace', makeTaperedTube(lowerScrollPts, 0.009 * S, 10, 6), matIron);

        const capGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.074 * S, 0.024 * S], [0.042 * S, 0.058 * S],
            [0.016 * S, 0.082 * S], [0.020 * S, 0.102 * S], [0, 0.118 * S]
        ], 10);
        const lanternCap = markNamedPart(makeMesh('bench_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(lx, ly - 0.015 * S, lz);

        const baseGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0.012 * S], [0.064 * S, 0.032 * S], [0.072 * S, 0.048 * S], [0, 0.048 * S]
        ], 10);
        const lanternBase = makeMesh('bench_lantern_base', baseGeo, matIron);
        lanternBase.position.set(lx, ly - 0.175 * S, lz);

        const glassGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0], [0.068 * S, 0.115 * S], [0, 0.115 * S]
        ], 10);
        const lanternGlass = markNamedPart(makeMesh('bench_lantern_glass', glassGeo, matGlass, false));
        lanternGlass.position.set(lx, ly - 0.128 * S, lz);

        const bulbGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.012 * S], [0.028 * S, 0.042 * S], [0.018 * S, 0.072 * S], [0, 0.084 * S]
        ], 10);
        const lanternBulb = markNamedPart(makeMesh('bench_lantern_bulb', bulbGeo, matGlow, false));
        lanternBulb.position.set(lx, ly - 0.118 * S, lz);

        animGroup.add(lanternArm, lanternBrace, lanternCap, lanternBase, lanternGlass, lanternBulb);
        capGeo.dispose();
        baseGeo.dispose();
        glassGeo.dispose();
        bulbGeo.dispose();

        for (let k = 0; k < 4; k++) {
            const ang = (k + 0.5) * Math.PI * 0.5;
            const c = Math.cos(ang), s = Math.sin(ang);
            makeStrutBetween(
                `bench_lantern_muntin_${k + 1}`,
                [lx + c * 0.058 * S, ly - 0.130 * S, lz + s * 0.058 * S],
                [lx + c * 0.070 * S, ly - 0.012 * S, lz + s * 0.070 * S],
                0.005 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
            );
        }
    }

    addSocket('seat_point', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.25, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.25, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addCollider({
        name: 'col_bench_seat_base', type: 'box', parentNode: animGroup,
        center: [0, L.seatY * 0.5 + 0.01 * S, 0.0],
        halfExtents: [L.halfW + 0.02 * S, L.seatY * 0.5 + 0.01 * S, L.seatD * 0.52],
        layer: 'prop'
    });
    addCollider({
        name: 'col_bench_backrest', type: 'box', parentNode: animGroup,
        center: [0, L.backBaseY + L.backH * 0.5 * cosT, L.backBaseZ - L.backH * 0.5 * sinT],
        rot: [L.backTilt, 0, 0],
        halfExtents: [L.halfW + 0.02 * S, L.backH * 0.55, 0.045 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}