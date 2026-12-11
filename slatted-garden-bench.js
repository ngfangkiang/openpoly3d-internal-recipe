// Asset: slatted_garden_bench | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi slatted garden bench with wrought-iron scrolled A-frame, contoured wood slats, brass plaque & optional hanging lantern.

export const meta = {
    id: 'slatted_garden_bench',
    name: 'Slatted Garden Bench',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_bench', 'garden_furniture', 'courtyard_rest'],
    sceneTags: ['bench', 'garden', 'slatted', 'furniture', 'wood', 'wrought_iron', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'teak_iron', options: ['teak_iron', 'cedar_verdigris', 'painted_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.60, min: 1.30, max: 1.90, step: 0.15 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasSideLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Teak & Cast Iron', values: { colorway: 'teak_iron', accentColor: '', widthSpan: 1.60, hasArmrests: true, hasSideLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Bench', values: { colorway: 'painted_sage', accentColor: '', widthSpan: 1.30, hasArmrests: false, hasSideLantern: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Verdigris Park', values: { colorway: 'cedar_verdigris', accentColor: '', widthSpan: 1.90, hasArmrests: true, hasSideLantern: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Lantern Glow', values: { colorway: 'teak_iron', accentColor: '#FF9E2C', widthSpan: 1.60, hasArmrests: true, hasSideLantern: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Armless Cedar Bench', values: { colorway: 'cedar_verdigris', accentColor: '#FFD166', widthSpan: 1.75, hasArmrests: false, hasSideLantern: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['garden_stone_planter', 'wrought_iron_lamp_post', 'wooden_picnic_table', 'courtyard_birdbath'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['teak_iron', 'cedar_verdigris', 'painted_sage'], 'teak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.30, 1.90, 1.60);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasArmrests, hasSideLantern, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        teak_iron: { wood: '#9C6B3F', woodDark: '#754C29', iron: '#353C45', brass: '#D4A24C', glow: '#FF9E2C' },
        cedar_verdigris: { wood: '#B46842', woodDark: '#87482A', iron: '#3D5E58', brass: '#D9AE5F', glow: '#FFD166' },
        painted_sage: { wood: '#7C9A82', woodDark: '#5B7662', iron: '#3A414A', brass: '#C8B078', glow: '#FFF0A8' }
    };
    const pal = PALETTES[colorway] || PALETTES.teak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        benchW: widthSpan * S,
        frameX: (widthSpan * 0.5 - 0.14) * S,
        seatY: 0.44 * S,
        zSeatFront: 0.215 * S,
        zSeatRear: -0.165 * S,
        zFootFront: 0.235 * S,
        zFootRear: -0.245 * S,
        footH: 0.022 * S,
        slatThick: 0.026 * S,
        slatDepth: 0.072 * S,
        backTiltRad: 0.24,
        backBaseY: 0.45 * S,
        backTopY: 0.86 * S,
        backBaseZ: -0.182 * S,
        backTopZ: -0.282 * S,
        armY: 0.635 * S,
        rIron: 0.019 * S,
        rScroll: 0.012 * S,
        rBolt: 0.009 * S,
        plaqueW: 0.24 * S,
        plaqueH: 0.064 * S,
        hasArmrests,
        hasSideLantern
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bench_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#C99842';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3E14';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#F2D28B';
        ctx.lineWidth = 3;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#3B260A';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOTANICAL GARDEN', w * 0.5, h * 0.42, w - 56);
        ctx.font = 'bold 22px Georgia, serif';
        ctx.fillText('EST. 1924', w * 0.5, h * 0.72, w - 72);
    }, { width: 512, height: 140, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.teak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.60);
        }
    });

    const evalSeatContour = (u) => {
        const z = L.zSeatFront + u * (L.zSeatRear - L.zSeatFront);
        const y = L.seatY - 0.018 * S * Math.sin(u * Math.PI * 0.85) - 0.012 * S * u;
        const tilt = 0.12 * (1 - 2 * u);
        return { y, z, tilt };
    };

    const footGeo = makeRoundedBox(0.068 * S, L.footH, 0.078 * S, 0.008 * S, 2, smoothVal);
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.004 * S],
        [L.rBolt * 0.72, 0.009 * S], [0, 0.011 * S]
    ], 8);

    // 1. Cast-iron scrolled side A-frames + foot pads + rear stanchions
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * L.frameX;

        const footF = markNamedPart(makeMesh(`bench_foot_${tag}_f`, footGeo, matIron));
        footF.position.set(fx, L.footH * 0.5, L.zFootFront);
        const footB = markNamedPart(makeMesh(`bench_foot_${tag}_b`, footGeo, matIron));
        footB.position.set(fx, L.footH * 0.5, L.zFootRear);
        animGroup.add(footF, footB);

        const frontLegPts = [
            [fx, L.footH * 0.6, L.zFootFront],
            [fx, 0.16 * S, L.zFootFront - 0.012 * S],
            [fx, 0.30 * S, L.zFootFront - 0.018 * S],
            [fx, L.seatY - 0.016 * S, L.zSeatFront - 0.006 * S]
        ];
        const frontLeg = markNamedPart(makeMesh(
            `bench_front_leg_${tag}`,
            makeTaperedTube(frontLegPts, [L.rIron * 1.1, L.rIron, L.rIron, L.rIron * 1.05], 12, 8, {
                profile: 'rect', aspect: 0.65, squareness: 0.78, normalHint: [1, 0, 0]
            }),
            matIron
        ));

        const rearLegPts = [
            [fx, L.footH * 0.6, L.zFootRear],
            [fx, 0.19 * S, L.zFootRear + 0.025 * S],
            [fx, L.seatY - 0.022 * S, L.zSeatRear - 0.014 * S],
            [fx, 0.65 * S, -0.232 * S],
            [fx, L.backTopY + 0.015 * S, L.backTopZ - 0.004 * S]
        ];
        const rearStanchion = markNamedPart(makeMesh(
            `bench_stanchion_${tag}`,
            makeTaperedTube(rearLegPts, [L.rIron * 1.12, L.rIron * 1.04, L.rIron * 1.08, L.rIron * 0.96, L.rIron * 0.85], 16, 8, {
                profile: 'rect', aspect: 0.65, squareness: 0.78, normalHint: [1, 0, 0]
            }),
            matIron
        ));

        const seatRailPts = [0, 0.25, 0.5, 0.75, 1].map((u) => {
            const p = evalSeatContour(u);
            return [fx, p.y - L.slatThick * 0.5 - 0.006 * S, p.z];
        });
        const seatRail = markNamedPart(makeMesh(
            `bench_seat_rail_${tag}`,
            makeTaperedTube(seatRailPts, L.rIron * 0.96, 12, 8, {
                profile: 'rect', aspect: 0.68, squareness: 0.78, normalHint: [1, 0, 0]
            }),
            matIron
        ));

        const scrollArchPts = [
            [fx, 0.16 * S, L.zFootFront - 0.012 * S],
            [fx, 0.29 * S, 0.12 * S],
            [fx, 0.345 * S, 0.01 * S],
            [fx, 0.29 * S, -0.10 * S],
            [fx, 0.17 * S, L.zFootRear + 0.022 * S]
        ];
        const scrollArch = makeMesh(
            `bench_side_arch_${tag}`,
            makeTaperedTube(scrollArchPts, L.rScroll, 14, 8, { profile: 'round', normalHint: [1, 0, 0] }),
            matIron
        );

        const medallionRingPts = [];
        for (let k = 0; k <= 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            medallionRingPts.push([fx, 0.245 * S + Math.sin(a) * 0.055 * S, 0.01 * S + Math.cos(a) * 0.055 * S]);
        }
        const sideRing = makeMesh(
            `bench_side_ring_${tag}`,
            makeTaperedTube(medallionRingPts, L.rScroll * 0.78, 16, 6, { profile: 'round', closed: true, normalHint: [1, 0, 0] }),
            matIron
        );

        animGroup.add(frontLeg, rearStanchion, seatRail, scrollArch, sideRing);

        if (L.hasArmrests) {
            const armRailPts = [
                [fx, L.seatY - 0.02 * S, L.zSeatFront - 0.01 * S],
                [fx, 0.53 * S, L.zSeatFront + 0.015 * S],
                [fx, L.armY - 0.012 * S, 0.19 * S],
                [fx, L.armY - 0.008 * S, 0.0],
                [fx, L.armY - 0.012 * S, -0.228 * S]
            ];
            const armBracket = markNamedPart(makeMesh(
                `bench_arm_bracket_${tag}`,
                makeTaperedTube(armRailPts, L.rIron * 0.82, 14, 8, {
                    profile: 'rect', aspect: 0.72, squareness: 0.75, normalHint: [1, 0, 0]
                }),
                matIron
            ));
            const armCap = markNamedPart(makeMesh(
                `bench_arm_cap_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.43 * S, 0.011 * S, 2, smoothVal)),
                matWoodDark
            ));
            armCap.position.set(fx, L.armY + 0.008 * S, -0.015 * S);
            animGroup.add(armBracket, armCap);
        }
    }

    // 2. Center support spine & continuous under-seat stretchers + rear X-bracing (back_34 detail)
    const centerSeatPts = [0, 0.25, 0.5, 0.75, 1].map((u) => {
        const p = evalSeatContour(u);
        return [0, p.y - L.slatThick * 0.5 - 0.006 * S, p.z];
    });
    const centerSeatRib = markNamedPart(makeMesh(
        'bench_center_seat_rib',
        makeTaperedTube(centerSeatPts, L.rIron * 0.85, 10, 8, {
            profile: 'rect', aspect: 0.65, squareness: 0.78, normalHint: [1, 0, 0]
        }),
        matIron
    ));
    const centerBackPts = [
        [0, L.seatY - 0.024 * S, L.zSeatRear - 0.014 * S],
        [0, 0.65 * S, -0.232 * S],
        [0, L.backTopY + 0.005 * S, L.backTopZ - 0.004 * S]
    ];
    const centerBackRib = markNamedPart(makeMesh(
        'bench_center_back_rib',
        makeTaperedTube(centerBackPts, L.rIron * 0.82, 10, 8, {
            profile: 'rect', aspect: 0.65, squareness: 0.78, normalHint: [1, 0, 0]
        }),
        matIron
    ));
    animGroup.add(centerSeatRib, centerBackRib);

    makeStrutBetween('bench_stretcher_front', [-L.frameX, 0.365 * S, 0.155 * S], [L.frameX, 0.365 * S, 0.155 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('bench_stretcher_rear', [-L.frameX, 0.345 * S, -0.175 * S], [L.frameX, 0.345 * S, -0.175 * S], 0.015 * S, matIron, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('bench_rear_brace_l', [L.frameX, 0.18 * S, L.zFootRear + 0.02 * S], [0, 0.385 * S, L.zSeatRear - 0.014 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('bench_rear_brace_r', [-L.frameX, 0.18 * S, L.zFootRear + 0.02 * S], [0, 0.385 * S, L.zSeatRear - 0.014 * S], 0.011 * S, matIron, { parent: animGroup, embed: 0.016 * S });

    // 3. Contoured wooden seat slats + domed brass carriage bolts
    const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, L.slatThick, L.slatDepth, 0.008 * S, 2, smoothVal));
    for (let i = 0; i < 5; i++) {
        const u = i / 4;
        const p = evalSeatContour(u);
        const slat = markNamedPart(makeMesh(`bench_seat_slat_${i}`, seatSlatGeo, i === 0 ? matWoodDark : matWood));
        slat.position.set(0, p.y, p.z);
        slat.rotation.set(p.tilt, 0, (rand() - 0.5) * 0.008);
        animGroup.add(slat);

        for (const bx of [-L.frameX, 0, L.frameX]) {
            const bTag = bx > 0 ? 'l' : bx < 0 ? 'r' : 'c';
            const bolt = makeMesh(`bench_seat_bolt_${i}_${bTag}`, boltGeo, matBrass, false);
            bolt.position.set(bx, p.y + L.slatThick * 0.5 - 0.002 * S, p.z);
            bolt.rotation.x = p.tilt;
            animGroup.add(bolt);
        }
    }
    seatSlatGeo.dispose();

    // 4. Reclined wooden backrest slats + arched crest slat + engraved brass dedication plaque
    const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, 0.068 * S, L.slatThick, 0.008 * S, 2, smoothVal));
    const backFracs = [0.22, 0.44, 0.66];
    for (let j = 0; j < backFracs.length; j++) {
        const v = backFracs[j];
        const by = L.backBaseY + v * (L.backTopY - L.backBaseY);
        const bz = L.backBaseZ + v * (L.backTopZ - L.backBaseZ) + 0.015 * S;
        const slat = markNamedPart(makeMesh(`bench_back_slat_${j}`, backSlatGeo, matWood));
        slat.position.set(0, by, bz);
        slat.rotation.set(-L.backTiltRad, 0, (rand() - 0.5) * 0.008);
        animGroup.add(slat);

        for (const bx of [-L.frameX, L.frameX]) {
            const bolt = makeMesh(`bench_back_bolt_${j}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass, false);
            bolt.position.set(bx, by, bz + L.slatThick * 0.5 - 0.002 * S);
            bolt.rotation.x = Math.PI * 0.5 - L.backTiltRad;
            animGroup.add(bolt);
        }
    }
    backSlatGeo.dispose();

    const crestV = 0.90;
    const crestY = L.backBaseY + crestV * (L.backTopY - L.backBaseY);
    const crestZ = L.backBaseZ + crestV * (L.backTopZ - L.backBaseZ) + 0.016 * S;
    const crestGroup = makeGroup('bench_crest_assembly');
    crestGroup.position.set(0, crestY, crestZ);
    crestGroup.rotation.x = -L.backTiltRad;
    animGroup.add(crestGroup);

    const hw = L.benchW * 0.5;
    const crestPts = [
        [-hw, -0.040 * S], [hw, -0.040 * S],
        [hw, 0.036 * S], [hw * 0.48, 0.044 * S],
        [0, 0.062 * S], [-hw * 0.48, 0.044 * S],
        [-hw, 0.036 * S]
    ];
    const crestMesh = markNamedPart(makeMesh(
        'bench_back_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, L.slatThick, 0.006 * S, { cornerRadius: 0.012 * S, bevelSegments: 2 })),
        matWoodDark
    ));
    crestGroup.add(crestMesh);

    for (const bx of [-L.frameX, L.frameX]) {
        const bolt = makeMesh(`bench_crest_bolt_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass, false);
        bolt.position.set(bx, 0, L.slatThick * 0.5 - 0.002 * S);
        bolt.rotation.x = Math.PI * 0.5;
        crestGroup.add(bolt);
    }

    const plaquePlate = markNamedPart(makeMesh(
        'bench_dedication_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.012 * S, 0.004 * S, 2, 2.5)),
        matBrass
    ));
    plaquePlate.position.set(0, 0.006 * S, L.slatThick * 0.5 + 0.004 * S);
    crestGroup.add(plaquePlate);
    mountSurfaceDecal('bench_plaque_decal', plaquePlate, matPlaqueDecal, [L.plaqueW * 0.92, L.plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, parent: crestGroup
    });

    // 5. Optional asymmetric wrought-iron crook & hanging garden lantern (+X side)
    if (L.hasSideLantern) {
        const lx = L.frameX + 0.165 * S;
        const lz = -0.175 * S;
        const crookPts = [
            [L.frameX, 0.68 * S, -0.238 * S],
            [L.frameX + 0.025 * S, 0.88 * S, -0.265 * S],
            [L.frameX + 0.08 * S, 1.05 * S, -0.22 * S],
            [lx, 1.08 * S, lz],
            [lx, 1.015 * S, lz]
        ];
        const crookArm = markNamedPart(makeMesh(
            'bench_lantern_crook',
            makeTaperedTube(crookPts, [0.014 * S, 0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], 16, 8, {
                profile: 'round', normalHint: [0, 0, 1]
            }),
            matIron
        ));
        animGroup.add(crookArm);
        makeStrutBetween('bench_lantern_gusset', [L.frameX, 0.84 * S, -0.275 * S], [L.frameX + 0.095 * S, 1.01 * S, -0.21 * S], 0.008 * S, matIron, { parent: animGroup, embed: 0.014 * S });

        const capY = 0.965 * S;
        const baseY = 0.805 * S;
        const capGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.062 * S, 0.014 * S],
            [0.036 * S, 0.040 * S], [0.014 * S, 0.056 * S], [0, 0.062 * S]
        ], 10);
        const capMesh = markNamedPart(makeMesh('bench_lantern_cap', capGeo, matBrass));
        capMesh.position.set(lx, capY, lz);

        const panGeo = makeLatheProfile([
            [0, -0.022 * S], [0.018 * S, -0.018 * S],
            [0.058 * S, 0], [0.062 * S, 0.016 * S], [0, 0.016 * S]
        ], 10);
        const panMesh = makeMesh('bench_lantern_base', panGeo, matBrass);
        panMesh.position.set(lx, baseY, lz);

        const glassGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.054 * S, 0.08 * S],
            [0.050 * S, 0.145 * S], [0, 0.145 * S]
        ], 12);
        const glassMesh = markNamedPart(makeMesh('bench_lantern_glass', glassGeo, matGlass, false));
        glassMesh.position.set(lx, baseY + 0.014 * S, lz);

        const coreGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.068 * S],
            [0.016 * S, 0.096 * S], [0, 0.106 * S]
        ], 10);
        const coreMesh = markNamedPart(makeMesh('bench_lantern_core', coreGeo, matGlow, false));
        coreMesh.position.set(lx, baseY + 0.020 * S, lz);

        animGroup.add(capMesh, panMesh, glassMesh, coreMesh);
        capGeo.dispose(); panGeo.dispose(); glassGeo.dispose(); coreGeo.dispose();

        for (let c = 0; c < 4; c++) {
            const ang = (c / 4) * Math.PI * 2 + Math.PI * 0.25;
            const dx = Math.cos(ang) * 0.054 * S;
            const dz = Math.sin(ang) * 0.054 * S;
            makeStrutBetween(`bench_lantern_rib_${c}`, [lx + dx, baseY + 0.010 * S, lz + dz], [lx + dx * 1.04, capY + 0.008 * S, lz + dz * 1.04], 0.005 * S, matIron, { parent: animGroup, embed: 0.008 * S });
        }
    }

    boltGeo.dispose();
    footGeo.dispose();

    // 6. Standard seating sockets & analytical colliders
    const seatSockY = L.seatY + 0.010 * S;
    addSocket('seat_point', animGroup, [0, seatSockY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_1', animGroup, [-L.benchW * 0.24, seatSockY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('seat_point_2', animGroup, [L.benchW * 0.24, seatSockY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addCollider({
        name: 'col_bench_seat_base', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, (L.seatY + 0.02 * S) * 0.5, 0.0],
        halfExtents: [L.benchW * 0.5, (L.seatY + 0.02 * S) * 0.5, 0.26 * S]
    });
    addCollider({
        name: 'col_bench_backrest', type: 'box', parentNode: animGroup, layer: 'prop',
        center: [0, (L.backBaseY + L.backTopY) * 0.5, (L.backBaseZ + L.backTopZ) * 0.5],
        rot: [-L.backTiltRad, 0, 0],
        halfExtents: [L.benchW * 0.5, (L.backTopY - L.backBaseY) * 0.52, 0.04 * S]
    });
    if (L.hasSideLantern) {
        addCollider({
            name: 'col_bench_lantern', type: 'box', parentNode: animGroup, layer: 'prop',
            center: [L.frameX + 0.14 * S, 0.90 * S, -0.20 * S],
            halfExtents: [0.10 * S, 0.18 * S, 0.10 * S]
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}