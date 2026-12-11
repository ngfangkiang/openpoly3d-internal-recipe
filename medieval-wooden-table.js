// Asset: medieval_wooden_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Medieval planked oak trestle table with ironwork straps, sliding drawer, runner & candles

export const meta = {
    id: 'medieval_wooden_table',
    name: 'Medieval Wooden Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['dining_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['medieval', 'table', 'wood', 'tavern', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_iron', options: ['oak_iron', 'walnut_brass', 'pine_hearth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.15, max: 1.85, step: 0.10 },
        hasRunnerAndCandles: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tavern Oak Feast Table',
            values: { colorway: 'oak_iron', accentColor: '', widthSpan: 1.50, hasRunnerAndCandles: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Inn Side Table',
            values: { colorway: 'pine_hearth', accentColor: '', widthSpan: 1.15, hasRunnerAndCandles: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Hall Banquet Table',
            values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.85, hasRunnerAndCandles: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Candlelit Tavern Night',
            values: { colorway: 'oak_iron', accentColor: '#FF9E2C', widthSpan: 1.50, hasRunnerAndCandles: true, openAmount: 0.4, nightMode: true, scale: 0.95 }
        },
        alt_silhouette: {
            label: 'Bare Workshop Table',
            values: { colorway: 'walnut_brass', accentColor: '#FF3B6B', widthSpan: 1.65, hasRunnerAndCandles: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_wooden_bench', 'medieval_tavern_chair', 'medieval_iron_chandelier', 'medieval_oak_barrel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_iron', 'walnut_brass', 'pine_hearth'], 'oak_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.15, 1.85, 1.50);
    const hasRunnerAndCandles = options.hasRunnerAndCandles !== undefined ? Boolean(options.hasRunnerAndCandles) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasRunnerAndCandles, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        oak_iron: {
            wood: '#9C6B3F',
            woodDark: '#6E4726',
            iron: '#3A414A',
            brass: '#D4A24C',
            cloth: '#C93B4B',
            leather: '#5A3A22',
            wax: '#FFF6E5',
            glow: '#FF9E2C'
        },
        walnut_brass: {
            wood: '#6B4428',
            woodDark: '#472B18',
            iron: '#2E333B',
            brass: '#E2B45A',
            cloth: '#2F6FD6',
            leather: '#4B2D1A',
            wax: '#F9EEDB',
            glow: '#FFB74D'
        },
        pine_hearth: {
            wood: '#C4925A',
            woodDark: '#8A5D33',
            iron: '#424954',
            brass: '#C99646',
            cloth: '#3B8C5A',
            leather: '#6A4326',
            wax: '#FFF8EB',
            glow: '#FFA73B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_iron;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness, 2.20, 2.55, 2.35);

    const L = strictLayout({
        S,
        tableW: widthSpan * S,
        tableH: 0.76 * S,
        tableD: 0.84 * S,
        topThick: 0.064 * S,
        cleatW: 0.088 * S,
        apronH: 0.135 * S,
        apronInsetX: 0.11 * S,
        apronInsetZ: 0.095 * S,
        legH: 0.71 * S,
        legInsetX: 0.14 * S,
        legInsetZ: 0.125 * S,
        stretcherY: 0.19 * S,
        drawerW: 0.44 * S,
        drawerH: 0.105 * S,
        drawerD: 0.48 * S,
        drawerStroke: 0.28 * S
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.75, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_table_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
    });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matCloth = makeMat('mat_table_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_table_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matWax = makeMat('mat_table_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.44, metalness: 0.01
    });
    const matGlow = makeMat('mat_table_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('decal_tavern_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.woodDark,
            primaryColor: pal.brass,
            accentColor: pal.cloth,
            transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_cloth) matByName.mat_table_cloth.color.set(p.cloth);
        if (matByName.mat_table_leather) matByName.mat_table_leather.color.set(p.leather);
        if (matByName.mat_table_wax) matByName.mat_table_wax.color.set(p.wax);
        if (matByName.mat_table_glow) {
            matByName.mat_table_glow.color.set(g);
            setDayEmissive(matByName.mat_table_glow, g, 0.35);
            setNightEmissive(matByName.mat_table_glow, g, 1.65);
        }
    });

    // 1. Primary Tabletop: 4 heavy oak planks + breadboard end-cleats + forged iron corner straps
    const topCenterY = L.tableH - L.topThick * 0.5;
    const innerSpanW = L.tableW - L.cleatW * 2 + 0.012 * S;
    const plankCount = 4;
    const plankD = (L.tableD - 0.018 * S) / plankCount;

    for (let i = 0; i < plankCount; i++) {
        const pz = -L.tableD * 0.5 + 0.009 * S + plankD * (i + 0.5);
        const hJitter = (rand() - 0.5) * 0.003 * S;
        const plankGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(innerSpanW, L.topThick + hJitter, plankD - 0.005 * S, 0.012 * S, 2, smoothVal)
        );
        const plank = markNamedPart(makeMesh(`table_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark));
        plank.position.set(0, topCenterY + hJitter * 0.5, pz);
        plank.rotation.x = (rand() - 0.5) * 0.012;
        animGroup.add(plank);
    }

    const dowelGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.014 * S], [0.007 * S, 0.018 * S], [0, 0.018 * S]], 8);
    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 7, 5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cleatX = sx * (L.tableW * 0.5 - L.cleatW * 0.5);
        const cleat = markNamedPart(makeMesh(
            `table_cleat_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cleatW, L.topThick + 0.008 * S, L.tableD + 0.010 * S, 0.014 * S, 2, smoothVal)),
            matWoodDark
        ));
        cleat.position.set(cleatX, topCenterY, 0);
        animGroup.add(cleat);

        for (const dz of [-0.28, -0.09, 0.09, 0.28]) {
            const peg = makeMesh(`table_dowel_${tag}_${dz > 0 ? 'p' : 'n'}_${Math.round(Math.abs(dz) * 100)}`, dowelGeo, matWood);
            peg.position.set(cleatX, L.tableH - 0.002 * S, dz * L.tableD);
            animGroup.add(peg);
        }

        for (const sz of [-1, 1]) {
            const cTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
            const strapEnd = makeMesh(
                `table_iron_strap_end_${cTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.topThick + 0.016 * S, 0.14 * S, 0.005 * S, 1, 2.5)),
                matIron
            );
            strapEnd.position.set(sx * (L.tableW * 0.5 + 0.004 * S), topCenterY, sz * (L.tableD * 0.5 - 0.062 * S));

            const strapSide = makeMesh(
                `table_iron_strap_side_${cTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.topThick + 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5)),
                matIron
            );
            strapSide.position.set(sx * (L.tableW * 0.5 - 0.064 * S), topCenterY, sz * (L.tableD * 0.5 + 0.005 * S));

            const rivetTop = makeMesh(`table_corner_rivet_${cTag}`, rivetGeo, matBrass);
            rivetTop.position.set(sx * (L.tableW * 0.5 - 0.032 * S), L.tableH + 0.006 * S, sz * (L.tableD * 0.5 - 0.032 * S));
            animGroup.add(strapEnd, strapSide, rivetTop);
        }
    }
    dowelGeo.dispose();

    // 2. Secondary Apron Frame (Recessed Rear & Side Wainscoting + Split Front Frame for Drawer)
    const apronY = L.tableH - L.topThick - L.apronH * 0.5 + 0.008 * S;
    const apronSpanW = L.tableW - L.apronInsetX * 2;
    const apronSpanD = L.tableD - L.apronInsetZ * 2;

    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(apronSpanW, L.apronH, 0.044 * S, 0.024 * S, 0.016 * S, 0.006 * S),
        matWoodDark
    ));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, apronY, -L.tableD * 0.5 + L.apronInsetZ);
    animGroup.add(apronBack);

    // Rear Heraldic Crest Medallion on -Z apron for rich BACK 3/4 view
    const rearPlaqueGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.012 * S], [0.048 * S, 0.018 * S], [0, 0.018 * S]], 16);
    rearPlaqueGeo.rotateX(-Math.PI * 0.5);
    const rearPlaque = markNamedPart(makeMesh('table_rear_crest_plaque', rearPlaqueGeo, matBrass));
    mountOnBounds(rearPlaque, apronBack, '-z', 0.004 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('table_rear_crest_decal', rearPlaque, crestDecalMat, [0.088 * S, 0.088 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S
    });
    rearPlaqueGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `table_apron_side_${tag}`,
            makeRecessedPanel(0.042 * S, L.apronH, apronSpanD, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideApron.position.set(sx * (L.tableW * 0.5 - L.apronInsetX), apronY, 0);
        animGroup.add(sideApron);

        const frontCheekW = Math.max(0.14 * S, (apronSpanW - L.drawerW - 0.03 * S) * 0.5);
        const cheekX = sx * (L.drawerW * 0.5 + 0.015 * S + frontCheekW * 0.5);
        const frontCheek = makeMesh(
            `table_apron_front_${tag}`,
            makeRoundedBox(frontCheekW, L.apronH, 0.040 * S, 0.008 * S, 1, 2.5),
            matWoodDark
        );
        frontCheek.position.set(cheekX, apronY, L.tableD * 0.5 - L.apronInsetZ);

        const ironPlate = makeMesh(
            `table_apron_plate_${tag}`,
            makeRoundedBox(0.065 * S, L.apronH * 0.62, 0.014 * S, 0.004 * S, 1, 2.5),
            matIron
        );
        ironPlate.position.set(cheekX, apronY, L.tableD * 0.5 - L.apronInsetZ + 0.020 * S);
        animGroup.add(frontCheek, ironPlate);
    }

    // 3. Turned Baluster Legs, Iron Foot Ferrules, H-Stretcher Beam & Mortise Wedges
    const legGeo = makeLatheProfile([
        [0, 0],
        [0.044 * S, 0],
        [0.046 * S, 0.055 * S],
        [0.032 * S, 0.11 * S],
        [0.048 * S, 0.24 * S],
        [0.052 * S, 0.34 * S],
        [0.036 * S, 0.45 * S],
        [0.044 * S, 0.56 * S],
        [0.052 * S, L.legH],
        [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.049 * S, 0],
        [0.051 * S, 0.068 * S],
        [0.044 * S, 0.078 * S],
        [0, 0.078 * S]
    ], 12);

    const legX = L.tableW * 0.5 - L.legInsetX;
    const legZ = L.tableD * 0.5 - L.legInsetZ;

    for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        for (const sz of [-1, 1]) {
            const tag = `${xTag}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legX;
            const lz = sz * legZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const ferrule = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matIron);
            ferrule.position.set(lx, 0, lz);
            animGroup.add(leg, ferrule);

            // Diagonal knee brace from leg up into apron underside
            makeStrutBetween(
                `table_knee_brace_${tag}`,
                [lx, 0.42 * S, lz],
                [lx - sx * 0.14 * S, apronY - 0.02 * S, lz],
                0.018 * S,
                matWoodDark,
                { parent: animGroup, embed: 0.018 * S }
            );
        }

        // Side trestle cross-stretcher connecting front and rear legs
        const sideStretcher = markNamedPart(makeMesh(
            `table_side_stretcher_${xTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.074 * S, legZ * 2 + 0.04 * S, 0.012 * S, 2, smoothVal)),
            matWoodDark
        ));
        sideStretcher.position.set(sx * legX, L.stretcherY, 0);
        animGroup.add(sideStretcher);

        // Protruding wooden mortise-and-tenon wedge pin on outside of each side stretcher
        const wedgePts = [[-0.016 * S, -0.048 * S], [0.016 * S, -0.048 * S], [0.010 * S, 0.048 * S], [-0.010 * S, 0.048 * S]];
        const wedge = makeMesh(`table_tenon_wedge_${xTag}`, makeBeveledExtrude(wedgePts, 0.024 * S, 0.004 * S, { axis: 'z' }), matWood);
        wedge.position.set(sx * (legX + 0.056 * S), L.stretcherY, 0);
        wedge.rotation.z = sx * -0.14;
        animGroup.add(wedge);

        // Forged iron stretcher collar band
        const collar = makeMesh(
            `table_stretcher_collar_${xTag}`,
            makeRoundedBox(0.026 * S, 0.088 * S, 0.086 * S, 0.005 * S, 1, 2.5),
            matIron
        );
        collar.position.set(sx * (legX - 0.11 * S), L.stretcherY, 0);
        animGroup.add(collar);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // Central heavy longitudinal trestle beam
    const centerBeam = markNamedPart(makeMesh(
        'table_center_stretcher',
        bakeConvexEdgeHighlight(makeRoundedBox(legX * 2 + 0.15 * S, 0.072 * S, 0.070 * S, 0.012 * S, 2, smoothVal)),
        matWood
    ));
    centerBeam.position.set(0, L.stretcherY, 0);
    animGroup.add(centerBeam);

    // 4. Articulated Under-Table Sliding Drawer (prismatic_slide, zeroed pivot + offset group)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, apronY, L.tableD * 0.5 - L.apronInsetZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'table_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'table_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.026 * S, 0.008 * S, 2, smoothVal)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.008 * S);

    const escutcheon = makeMesh(
        'table_drawer_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matIron
    );
    escutcheon.position.set(0, 0, 0.023 * S);

    const ringPts = [];
    const rPull = 0.024 * S;
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rPull, Math.sin(a) * rPull - 0.012 * S, 0.036 * S]);
    }
    const pullRing = makeMesh('table_drawer_pull_ring', makeTaperedTube(ringPts, 0.0055 * S, 12, 6, { closed: true }), matBrass);

    // Rolled parchment scroll & brass seal tucked inside the recessed drawer cavity
    const scrollGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.022 * S, 0.16 * S], [0.020 * S, 0.22 * S], [0, 0.22 * S]], 10);
    scrollGeo.rotateZ(Math.PI * 0.5);
    const scrollMesh = makeMesh('table_drawer_scroll', scrollGeo, matWax);
    scrollMesh.position.set(0.09 * S, -0.015 * S, -0.18 * S);
    scrollMesh.rotation.y = 0.18;
    const scrollTie = makeMesh('table_drawer_scroll_tie', makeRoundedBox(0.018 * S, 0.048 * S, 0.048 * S, 0.006 * S, 1, 2.5), matCloth);
    scrollTie.position.set(-0.02 * S, -0.015 * S, -0.16 * S);
    scrollTie.rotation.y = 0.18;
    scrollGeo.dispose();

    drawerOff.add(drawerBox, drawerFront, escutcheon, pullRing, scrollMesh, scrollTie);

    // 5. Optional Storytelling Props: Heraldic Table Runner, Twin Candelabra, Tankard & Leather Ledger
    if (hasRunnerAndCandles) {
        const runnerW = L.tableW * 0.74;
        const runnerD = 0.26 * S;
        const runnerPts = [
            [-runnerW * 0.5, 0],
            [-runnerW * 0.42, runnerD * 0.5],
            [runnerW * 0.42, runnerD * 0.5],
            [runnerW * 0.5, 0],
            [runnerW * 0.42, -runnerD * 0.5],
            [-runnerW * 0.42, -runnerD * 0.5]
        ];
        const runnerMesh = markNamedPart(makeMesh(
            'table_runner_cloth',
            makeBeveledExtrude(runnerPts, 0.008 * S, 0.003 * S, { axis: 'y' }),
            matCloth
        ));
        runnerMesh.position.set(0, L.tableH + 0.004 * S, 0);
        animGroup.add(runnerMesh);

        for (const sx of [-1, 1]) {
            const tassel = makeMesh(`table_runner_tassel_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            tassel.scale.set(1.4, 0.7, 1.4);
            tassel.position.set(sx * (runnerW * 0.5 + 0.008 * S), L.tableH + 0.006 * S, 0);
            animGroup.add(tassel);
        }

        // Twin-arm forged iron candelabra (asymmetric left-rear anchor)
        const cx = -L.tableW * 0.26;
        const cz = -L.tableD * 0.16;
        const candBaseGeo = makeLatheProfile([
            [0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S], [0.024 * S, 0.042 * S],
            [0.016 * S, 0.16 * S], [0.028 * S, 0.175 * S], [0, 0.175 * S]
        ], 12);
        const candBase = markNamedPart(makeMesh('table_candelabra_stand', candBaseGeo, matIron));
        candBase.position.set(cx, L.tableH - 0.003 * S, cz);
        animGroup.add(candBase);
        candBaseGeo.dispose();

        const saucerGeo = makeLatheProfile([[0, 0], [0.036 * S, 0.008 * S], [0.032 * S, 0.016 * S], [0, 0.012 * S]], 10);
        const flameGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.014 * S], [0.009 * S, 0.032 * S], [0, 0.048 * S]], 8);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const armX = cx + sgn * 0.088 * S;
            const armY = L.tableH + (idx === 0 ? 0.185 : 0.215) * S;
            const armPts = [
                [cx, L.tableH + 0.135 * S, cz],
                [cx + sgn * 0.048 * S, L.tableH + 0.125 * S, cz],
                [armX, armY - 0.012 * S, cz]
            ];
            const armMesh = makeMesh(`table_candelabra_arm_${idx + 1}`, makeTaperedTube(armPts, 0.007 * S, 8, 6), matIron);
            const saucer = makeMesh(`table_candle_saucer_${idx + 1}`, saucerGeo, matBrass);
            saucer.position.set(armX, armY - 0.012 * S, cz);

            const candleH = (idx === 0 ? 0.095 : 0.078) * S;
            const candleGeo = makeLatheProfile([
                [0, 0], [0.018 * S, 0], [0.017 * S, candleH * 0.85], [0.015 * S, candleH], [0, candleH]
            ], 10);
            const candle = makeMesh(`table_candle_wax_${idx + 1}`, candleGeo, matWax);
            candle.position.set(armX, armY, cz);
            candleGeo.dispose();

            const flame = makeMesh(`table_candle_flame_${idx + 1}`, flameGeo, matGlow, false);
            flame.position.set(armX, armY + candleH + 0.002 * S, cz);
            animGroup.add(armMesh, saucer, candle, flame);
        }
        saucerGeo.dispose();
        flameGeo.dispose();

        // Oak & brass-banded tavern tankard (right-front)
        const tx = L.tableW * 0.28;
        const tz = L.tableD * 0.18;
        const tankardGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.052 * S, 0.025 * S], [0.044 * S, 0.135 * S],
            [0.036 * S, 0.135 * S], [0.036 * S, 0.112 * S], [0, 0.112 * S]
        ], 12);
        const tankard = markNamedPart(makeMesh('table_tavern_tankard', tankardGeo, matWoodDark));
        tankard.position.set(tx, L.tableH - 0.003 * S, tz);
        const hoopGeo = makeLatheProfile([[0, 0], [0.053 * S, 0], [0.053 * S, 0.014 * S], [0, 0.014 * S]], 12);
        const hoopBot = makeMesh('table_tankard_hoop_bot', hoopGeo, matBrass);
        hoopBot.position.set(tx, L.tableH + 0.026 * S, tz);
        const hoopTop = makeMesh('table_tankard_hoop_top', hoopGeo, matBrass);
        hoopTop.position.set(tx, L.tableH + 0.102 * S, tz);
        const handlePts = [
            [tx + 0.040 * S, L.tableH + 0.112 * S, tz],
            [tx + 0.082 * S, L.tableH + 0.092 * S, tz],
            [tx + 0.080 * S, L.tableH + 0.048 * S, tz],
            [tx + 0.042 * S, L.tableH + 0.030 * S, tz]
        ];
        const tankardHandle = makeMesh('table_tankard_handle', makeTaperedTube(handlePts, 0.008 * S, 8, 6), matIron);
        animGroup.add(tankard, hoopBot, hoopTop, tankardHandle);
        tankardGeo.dispose();
        hoopGeo.dispose();

        // Leather-bound tavern ledger book (left-front)
        const bx = -L.tableW * 0.28;
        const bz = L.tableD * 0.19;
        const bookCover = markNamedPart(makeMesh(
            'table_ledger_cover',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.23 * S, 0.006 * S, 1, 2.5)),
            matLeather
        ));
        bookCover.position.set(bx, L.tableH + 0.016 * S, bz);
        bookCover.rotation.y = 0.22;
        const bookPages = makeMesh(
            'table_ledger_pages',
            makeRoundedBox(0.168 * S, 0.026 * S, 0.214 * S, 0.003 * S, 1, 2.6),
            matWax
        );
        bookPages.position.set(bx + 0.005 * S, L.tableH + 0.016 * S, bz);
        bookPages.rotation.y = 0.22;
        animGroup.add(bookCover, bookPages);
    }

    rivetGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', animGroup, [-L.tableW * 0.26, L.tableH, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_2', animGroup, [L.tableW * 0.26, L.tableH, -0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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