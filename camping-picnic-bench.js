// Asset: camping_picnic_bench | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Style: vinyl_chibi cozy_artisan_wood
export const meta = {
    id: 'camping_picnic_bench',
    name: 'Camping Picnic Bench',
    pack: 'camping_outdoor',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.15,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['placeable_floor', 'surface_placement', 'seating_surface', 'campsite_lighting', 'customizable_colorway'],
    sceneTags: ['camping', 'picnic', 'bench', 'table', 'outdoor', 'wood', 'lantern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    socketDescriptions: {
        tabletop_center: 'Center of picnic tabletop for camp stoves, food trays, or lanterns',
        top_stack: 'Secondary tabletop placement zone for mugs, maps, or small props',
        seat_point_1: 'Front-left bench seating anchor facing the tabletop',
        seat_point_2: 'Front-right bench seating anchor facing the tabletop',
        seat_point_3: 'Rear-center bench seating anchor facing the tabletop'
    },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'cedar_pine',
            options: ['cedar_pine', 'park_redwood', 'birch_ranger']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        tableLength: {
            type: 'number',
            group: 'proportion',
            default: 1.80,
            min: 1.50,
            max: 2.20,
            step: 0.10
        },
        hasCampGear: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        hasLanternPost: {
            type: 'boolean',
            group: 'structure',
            default: true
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
            min: 0.80,
            max: 1.25,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Cedar Campsite Bench',
            values: { colorway: 'cedar_pine', accentColor: '', tableLength: 1.80, hasCampGear: true, hasLanternPost: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Trail Bench',
            values: { colorway: 'birch_ranger', accentColor: '', tableLength: 1.50, hasCampGear: false, hasLanternPost: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ranger Feast Table',
            values: { colorway: 'park_redwood', accentColor: '', tableLength: 2.20, hasCampGear: true, hasLanternPost: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Evening Campfire Glow',
            values: { colorway: 'cedar_pine', accentColor: '#FF9E2C', tableLength: 1.90, hasCampGear: true, hasLanternPost: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Redwood Table With Gear',
            values: { colorway: 'park_redwood', accentColor: '#3B8C5A', tableLength: 2.00, hasCampGear: true, hasLanternPost: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'camping_stone_firepit',
        'camping_canvas_tent',
        'camping_cooler_chest',
        'camping_trail_signpost'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_pine', 'park_redwood', 'birch_ranger'], 'cedar_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.50, 2.20, 1.80);
    const hasCampGear = options.hasCampGear !== undefined ? Boolean(options.hasCampGear) : true;
    const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasCampGear, hasLanternPost, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const weather = roleProfile.weatheringPreset || 'subtle';

    const PALETTES = {
        cedar_pine: {
            wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C',
            cloth: '#C93B4B', leather: '#5A3A22', enamel: '#2F6FD6', glow: '#FF9E2C'
        },
        park_redwood: {
            wood: '#8A462E', woodDark: '#592B1C', iron: '#343A42', brass: '#E0B054',
            cloth: '#3B8C5A', leather: '#4D2F1C', enamel: '#C93B4B', glow: '#FFAA3B'
        },
        birch_ranger: {
            wood: '#C8A372', woodDark: '#87633B', iron: '#434C57', brass: '#CFA049',
            cloth: '#2F6FD6', leather: '#634127', enamel: '#3B8C5A', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tableL: tableLength * S,
        tableH: 0.75 * S,
        tableD: 0.78 * S,
        seatH: 0.45 * S,
        seatD: 0.30 * S,
        seatZ: 0.64 * S,
        totalD: 1.58 * S,
        plankThick: 0.044 * S,
        plankGap: 0.012 * S,
        frameX: (tableLength * 0.5 - 0.30) * S,
        legW: 0.068 * S,
        legD: 0.088 * S,
        beamW: 0.056 * S,
        beamH: 0.082 * S,
        cleatH: 0.072 * S,
        footH: 0.042 * S,
        lanternH: 0.25 * S,
        rLantern: 0.068 * S,
        rMug: 0.044 * S,
        rThermos: 0.046 * S,
        rRoll: 0.072 * S,
        rBolt: 0.013 * S,
        rGrommet: 0.036 * S
    });

    const matWood = makeMat('mat_bench_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: weather
    });
    const matWoodDark = makeMat('mat_bench_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: weather
    });
    const matIron = makeMat('mat_bench_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: weather
    });
    const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_bench_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_bench_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matEnamel = makeMat('mat_bench_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.28, metalness: 0.12
    });
    const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_bench_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_pine;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bench_wood) matByName.mat_bench_wood.color.set(p.wood);
        if (matByName.mat_bench_wood_dark) matByName.mat_bench_wood_dark.color.set(p.woodDark);
        if (matByName.mat_bench_iron) matByName.mat_bench_iron.color.set(p.iron);
        if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
        if (matByName.mat_bench_cloth) matByName.mat_bench_cloth.color.set(p.cloth);
        if (matByName.mat_bench_leather) matByName.mat_bench_leather.color.set(p.leather);
        if (matByName.mat_bench_enamel) matByName.mat_bench_enamel.color.set(p.enamel);
        if (matByName.mat_bench_glow) {
            matByName.mat_bench_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bench_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_bench_glow, gHex, 1.65);
        }
    });

    const topPlankCount = 5;
    const topPlankD = (L.tableD - L.plankGap * (topPlankCount - 1)) / topPlankCount;
    const topPlankGeo = makeRoundedBox(L.tableL, L.plankThick, topPlankD, 0.011 * S, 2, smooth);
    let frontTopPlank = null;
    for (let i = 0; i < topPlankCount; i++) {
        const pz = -L.tableD * 0.5 + topPlankD * 0.5 + i * (topPlankD + L.plankGap);
        const plank = markNamedPart(makeMesh(`bench_top_plank_${i + 1}`, topPlankGeo, matWood));
        plank.position.set(0, L.tableH - L.plankThick * 0.5, pz);
        plank.rotation.z = (rand() - 0.5) * 0.008;
        animGroup.add(plank);
        if (i === topPlankCount - 1) frontTopPlank = plank;
    }
    topPlankGeo.dispose();

    const seatPlankD = (L.seatD - L.plankGap) * 0.5;
    const seatPlankGeo = makeRoundedBox(L.tableL, L.plankThick, seatPlankD, 0.011 * S, 2, smooth);
    for (const sz of [-1, 1]) {
        const sideTag = sz > 0 ? 'f' : 'b';
        for (let j = 0; j < 2; j++) {
            const offsetZ = (j === 0 ? -0.5 : 0.5) * (seatPlankD + L.plankGap);
            const seatPlank = markNamedPart(makeMesh(`bench_seat_${sideTag}_${j + 1}`, seatPlankGeo, matWood));
            seatPlank.position.set(0, L.seatH - L.plankThick * 0.5, sz * L.seatZ + offsetZ);
            seatPlank.rotation.z = (rand() - 0.5) * 0.008;
            animGroup.add(seatPlank);
        }
    }
    seatPlankGeo.dispose();

    const grommetGeo = makeLatheProfile([
        [0, 0], [L.rGrommet, 0], [L.rGrommet, 0.009 * S],
        [L.rGrommet * 0.62, 0.011 * S], [L.rGrommet * 0.58, 0.004 * S], [0, 0.004 * S]
    ], 14);
    const grommet = makeMesh('bench_umbrella_grommet', grommetGeo, matBrass);
    grommet.position.set(0, L.tableH - 0.002 * S, 0);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.6));
    const plaque = markNamedPart(makeMesh('bench_site_plaque', plaqueGeo, matWoodDark));
    mountOnBounds(plaque, frontTopPlank, '+z', 0.003 * S, [-L.tableL * 0.28, 0, 0], animGroup);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_bench_site_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3B2616';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PINE RIDGE · 04', w * 0.5, h * 0.5 + 1, w - 28);
    }, { width: 256, height: 64, roughness: 0.58, metalness: 0.08 });
    mountSurfaceDecal('bench_site_decal', plaque, matPlaqueDecal, [0.22 * S, 0.028 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cleatY = L.tableH - L.plankThick - L.cleatH * 0.5 + 0.005 * S;
    const beamY = L.seatH - L.plankThick - L.beamH * 0.5 + 0.005 * S;
    const topZ = 0.24 * S;
    const botZ = 0.54 * S;
    const legTopY = L.tableH - L.plankThick - 0.006 * S;
    const legBotY = L.footH * 0.5;
    const legDxY = legTopY - legBotY;
    const legDz = botZ - topZ;
    const legLen = Math.hypot(legDxY, legDz);
    const legTilt = Math.atan2(legDz, legDxY);

    const cleatGeo = makeRoundedBox(L.beamW, L.cleatH, L.tableD - 0.08 * S, 0.009 * S, 1, 2.5);
    const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.totalD - 0.08 * S, 0.010 * S, 1, 2.5);
    const legGeo = makeRoundedBox(L.legW, legLen, L.legD, 0.010 * S, 2, 2.5);
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.028 * S, L.footH, L.legD + 0.040 * S, 0.008 * S, 1, 2.6));
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.095 * S, 0.145 * S, 0.004 * S, 1, 2.6));
    const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);

    const spineGeo = makeRoundedBox(L.frameX * 2.0 + L.beamW, 0.062 * S, 0.068 * S, 0.008 * S, 1, 2.5);
    const spine = markNamedPart(makeMesh('bench_center_spine', spineGeo, matWoodDark));
    spine.position.set(0, cleatY - 0.004 * S, 0);
    animGroup.add(spine);
    spineGeo.dispose();

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const fx = sx * L.frameX;
        const innerX = fx - sx * (L.legW * 0.5 + L.beamW * 0.5 - 0.004 * S);
        const outerGussetX = fx + sx * (L.legW * 0.5 + 0.005 * S);

        const cleat = markNamedPart(makeMesh(`bench_top_cleat_${sTag}`, cleatGeo, matWoodDark));
        cleat.position.set(innerX, cleatY, 0);
        const beam = markNamedPart(makeMesh(`bench_crossbeam_${sTag}`, beamGeo, matWoodDark));
        beam.position.set(innerX, beamY, 0);
        animGroup.add(cleat, beam);

        makeStrutBetween(
            `bench_brace_${sTag}`,
            [0, cleatY - 0.010 * S, 0],
            [innerX, beamY, 0],
            0.022 * S,
            matIron,
            { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
        );

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const leg = markNamedPart(makeMesh(`bench_leg_${sTag}_${zTag}`, legGeo, matWoodDark));
            leg.position.set(fx, (legTopY + legBotY) * 0.5, sz * (topZ + botZ) * 0.5);
            leg.rotation.x = sz * legTilt;
            animGroup.add(leg);

            const foot = makeMesh(`bench_foot_${sTag}_${zTag}`, footGeo, matIron);
            foot.position.set(fx, L.footH * 0.5, sz * botZ);
            animGroup.add(foot);

            const tBeam = (legTopY - beamY) / legDxY;
            const zAtBeam = sz * (topZ + legDz * tBeam);
            const gusset = makeMesh(`bench_gusset_${sTag}_${zTag}`, gussetGeo, matIron);
            gusset.position.set(outerGussetX, beamY, zAtBeam);
            animGroup.add(gusset);

            for (const bz of [-0.038 * S, 0.038 * S]) {
                const bolt = makeMesh(`bench_bolt_${sTag}_${zTag}_${bz > 0 ? '1' : '2'}`, boltGeo, matBrass);
                bolt.position.set(outerGussetX + sx * 0.007 * S, beamY, zAtBeam + bz);
                animGroup.add(bolt);
            }
        }
    }
    cleatGeo.dispose(); beamGeo.dispose(); legGeo.dispose(); footGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

    const buildLantern = (basePos, namePrefix) => {
        const baseGeo = makeLatheProfile([
            [0, 0], [L.rLantern, 0], [L.rLantern * 1.04, 0.024 * S],
            [L.rLantern * 0.88, 0.056 * S], [L.rLantern * 0.72, 0.068 * S], [0, 0.068 * S]
        ], 14);
        const capGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 1.08, 0.012 * S],
            [L.rLantern * 0.68, 0.048 * S], [L.rLantern * 0.42, 0.064 * S], [0, 0.068 * S]
        ], 14);
        const glassGeo = makeLatheProfile([
            [L.rLantern * 0.68, 0], [L.rLantern * 0.80, 0.056 * S], [L.rLantern * 0.68, 0.114 * S]
        ], 14);

        const lx = basePos[0], ly = basePos[1], lz = basePos[2];
        const lBase = markNamedPart(makeMesh(`${namePrefix}_base`, baseGeo, matBrass));
        lBase.position.set(lx, ly, lz);
        const lGlass = makeMesh(`${namePrefix}_globe`, glassGeo, matGlass, false);
        lGlass.position.set(lx, ly + 0.064 * S, lz);
        const lCap = makeMesh(`${namePrefix}_cap`, capGeo, matBrass);
        lCap.position.set(lx, ly + 0.174 * S, lz);
        const lCore = makeMesh(`${namePrefix}_core`, new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
        lCore.scale.set(0.85, 1.35, 0.85);
        lCore.position.set(lx, ly + 0.118 * S, lz);
        const lRing = makeMesh(`${namePrefix}_ring`, new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12), matIron);
        lRing.position.set(lx, ly + L.lanternH, lz);
        animGroup.add(lBase, lGlass, lCap, lCore, lRing);

        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + 0.35;
            const gx = lx + Math.cos(ang) * L.rLantern * 0.86;
            const gz = lz + Math.sin(ang) * L.rLantern * 0.86;
            makeStrutBetween(
                `${namePrefix}_guard_${k + 1}`,
                [gx, ly + 0.058 * S, gz],
                [gx, ly + 0.184 * S, gz],
                0.0045 * S,
                matIron,
                { parent: animGroup, embed: 0.006 * S, radialSeg: 6 }
            );
        }
        baseGeo.dispose(); capGeo.dispose(); glassGeo.dispose();
    };

    if (hasLanternPost) {
        const postBaseX = L.tableL * 0.5 + 0.016 * S;
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plankThick + 0.036 * S, 0.092 * S, 0.008 * S, 1, 2.6));
        const clampMesh = markNamedPart(makeMesh('bench_lantern_clamp', clampGeo, matIron));
        clampMesh.position.set(L.tableL * 0.5 - 0.008 * S, L.tableH - L.plankThick * 0.5, 0);
        animGroup.add(clampMesh);
        clampGeo.dispose();

        const hookPts = [
            [postBaseX, L.tableH - 0.03 * S, 0],
            [postBaseX, L.tableH + 0.34 * S, 0],
            [postBaseX, L.tableH + 0.58 * S, 0],
            [postBaseX - 0.08 * S, L.tableH + 0.65 * S, 0],
            [postBaseX - 0.21 * S, L.tableH + 0.62 * S, 0],
            [postBaseX - 0.24 * S, L.tableH + 0.55 * S, 0]
        ];
        const postGeo = makeTaperedTube(hookPts, [0.015 * S, 0.014 * S, 0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S], 18, 8);
        const postMesh = markNamedPart(makeMesh('bench_lantern_post', postGeo, matIron));
        animGroup.add(postMesh);
        postGeo.dispose();

        const hookTipX = postBaseX - 0.24 * S;
        const hookTipY = L.tableH + 0.55 * S;
        const lanternTopY = hookTipY - 0.065 * S;
        makeStrutBetween(
            'bench_lantern_chain',
            [hookTipX, hookTipY + 0.008 * S, 0],
            [hookTipX, lanternTopY - 0.008 * S, 0],
            0.005 * S,
            matIron,
            { parent: animGroup, embed: 0.005 * S, radialSeg: 6 }
        );
        buildLantern([hookTipX, lanternTopY - L.lanternH, 0], 'bench_hanging_lantern');
    } else if (hasCampGear) {
        buildLantern([L.tableL * 0.26, L.tableH - 0.002 * S, -0.14 * S], 'bench_table_lantern');
    }

    if (hasCampGear) {
        const runnerW = 0.36 * S;
        const runnerTopGeo = makeRoundedBox(runnerW, 0.008 * S, L.tableD + 0.014 * S, 0.003 * S, 1, 2.5);
        const runnerTop = markNamedPart(makeMesh('bench_table_runner', runnerTopGeo, matCloth));
        runnerTop.position.set(-L.tableL * 0.06, L.tableH + 0.005 * S, 0);
        animGroup.add(runnerTop);
        runnerTopGeo.dispose();

        const flapGeo = makeSubdividedSheet(runnerW, 0.13 * S, 0.007 * S, {
            segX: 6, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
            pleatAmp: 0.006 * S, pleatCount: 3, centered: false
        });
        for (const sz of [-1, 1]) {
            const flap = makeMesh(`bench_runner_flap_${sz > 0 ? 'f' : 'b'}`, flapGeo, matCloth);
            flap.position.set(-L.tableL * 0.06, L.tableH + 0.004 * S, sz * (L.tableD * 0.5 + 0.008 * S));
            if (sz < 0) flap.rotation.y = Math.PI;
            animGroup.add(flap);
        }
        flapGeo.dispose();

        const mugX = -L.tableL * 0.12;
        const mugZ = 0.16 * S;
        const mugGeo = makeLatheProfile([
            [0, 0], [L.rMug * 0.92, 0], [L.rMug, 0.014 * S],
            [L.rMug, 0.088 * S], [L.rMug * 1.06, 0.094 * S],
            [L.rMug * 0.86, 0.094 * S], [L.rMug * 0.82, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const mug = markNamedPart(makeMesh('bench_enamel_mug', mugGeo, matEnamel));
        mug.position.set(mugX, L.tableH + 0.008 * S, mugZ);
        const mugHandle = makeMesh('bench_mug_handle', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12, Math.PI), matEnamel);
        mugHandle.rotation.set(0, 0.55, -Math.PI * 0.5);
        mugHandle.position.set(mugX + Math.cos(0.55) * L.rMug * 0.94, L.tableH + 0.056 * S, mugZ - Math.sin(0.55) * L.rMug * 0.94);
        animGroup.add(mug, mugHandle);
        mugGeo.dispose();

        const thermX = -L.tableL * 0.24;
        const thermZ = -0.10 * S;
        const thermGeo = makeLatheProfile([
            [0, 0], [L.rThermos * 0.95, 0], [L.rThermos, 0.016 * S],
            [L.rThermos, 0.185 * S], [L.rThermos * 0.82, 0.215 * S], [0, 0.215 * S]
        ], 14);
        const thermCapGeo = makeLatheProfile([
            [0, 0], [L.rThermos * 0.84, 0], [L.rThermos * 0.82, 0.048 * S],
            [L.rThermos * 0.72, 0.056 * S], [0, 0.056 * S]
        ], 12);
        const thermos = markNamedPart(makeMesh('bench_camp_thermos', thermGeo, matEnamel));
        thermos.position.set(thermX, L.tableH - 0.002 * S, thermZ);
        const thermCap = makeMesh('bench_thermos_cap', thermCapGeo, matBrass);
        thermCap.position.set(thermX, L.tableH + 0.208 * S, thermZ);
        animGroup.add(thermos, thermCap);
        thermGeo.dispose(); thermCapGeo.dispose();

        const rollX = -L.tableL * 0.25;
        const rollZ = -L.seatZ;
        const rollLen = 0.34 * S;
        const rollGeo = makeLatheProfile([
            [0, -rollLen * 0.5], [L.rRoll * 0.88, -rollLen * 0.5],
            [L.rRoll, -rollLen * 0.42], [L.rRoll * 0.96, 0],
            [L.rRoll, rollLen * 0.42], [L.rRoll * 0.88, rollLen * 0.5], [0, rollLen * 0.5]
        ], 14);
        const roll = markNamedPart(makeMesh('bench_blanket_roll', rollGeo, matCloth));
        roll.rotation.set(0, 0.12, Math.PI * 0.5);
        roll.position.set(rollX, L.seatH + L.rRoll * 0.92, rollZ);
        animGroup.add(roll);
        rollGeo.dispose();

        const strapGeo = new THREE.TorusGeometry(L.rRoll * 0.99, 0.008 * S, 6, 16);
        for (const sx of [-0.095 * S, 0.095 * S]) {
            const strap = makeMesh(`bench_blanket_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
            strap.rotation.set(0, Math.PI * 0.5 + 0.12, 0);
            strap.position.set(rollX + Math.cos(0.12) * sx, L.seatH + L.rRoll * 0.92, rollZ - Math.sin(0.12) * sx);
            animGroup.add(strap);
        }
        strapGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.tableL * 0.24, L.tableH, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point_1', animGroup, [-L.tableL * 0.22, L.seatH, L.seatZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_2', animGroup, [L.tableL * 0.22, L.seatH, L.seatZ], [0, Math.PI, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('seat_point_3', animGroup, [L.tableL * 0.16, L.seatH, -L.seatZ], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addCollider({
        name: 'col_picnic_table', type: 'box', parentNode: animGroup,
        center: [0, L.tableH * 0.5, 0], halfExtents: [L.tableL * 0.5, L.tableH * 0.5, L.tableD * 0.5], layer: 'prop'
    });
    addCollider({
        name: 'col_picnic_bench_f', type: 'box', parentNode: animGroup,
        center: [0, L.seatH * 0.5, L.seatZ], halfExtents: [L.tableL * 0.5, L.seatH * 0.5, L.seatD * 0.5], layer: 'prop'
    });
    addCollider({
        name: 'col_picnic_bench_b', type: 'box', parentNode: animGroup,
        center: [0, L.seatH * 0.5, -L.seatZ], halfExtents: [L.tableL * 0.5, L.seatH * 0.5, L.seatD * 0.5], layer: 'prop'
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