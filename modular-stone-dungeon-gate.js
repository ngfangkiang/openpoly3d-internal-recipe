// Asset: modular_stone_dungeon_gate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism (double doors + sliding portcullis)
// 3-tier chiseled ashlar stonework, beveled voussoir arch, forged iron hardware, and twin torch sconces.

export const meta = {
    id: 'modular_stone_dungeon_gate',
    name: 'Modular Stone Dungeon Gate',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: true,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'openable_gate', 'sliding_portcullis', 'tiling_wall'],
    sceneTags: ['dungeon', 'stone', 'gate', 'modular', 'arch', 'portcullis', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'crypt_slate',
            options: ['crypt_slate', 'obsidian_citadel', 'mossy_catacomb', 'sandstone_vault']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: {
            type: 'select',
            group: 'structure',
            default: 'battlement',
            options: ['flat_cornice', 'battlement', 'gothic_corbel']
        },
        hasPortcullisAndBraziers: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Battlement Gate',
            values: {
                colorway: 'crypt_slate',
                accentColor: '',
                wallHeight: 3.0,
                topTrimStyle: 'battlement',
                hasPortcullisAndBraziers: true,
                openAmount: 0.0,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Bare Stone Arch',
            values: {
                colorway: 'crypt_slate',
                accentColor: '',
                wallHeight: 2.6,
                topTrimStyle: 'flat_cornice',
                hasPortcullisAndBraziers: false,
                openAmount: 0.0,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Grand Open Vault Gate',
            values: {
                colorway: 'sandstone_vault',
                accentColor: '',
                wallHeight: 3.4,
                topTrimStyle: 'battlement',
                hasPortcullisAndBraziers: true,
                openAmount: 0.85,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Lit Citadel Night',
            values: {
                colorway: 'obsidian_citadel',
                accentColor: '#FF9E2C',
                wallHeight: 3.0,
                topTrimStyle: 'gothic_corbel',
                hasPortcullisAndBraziers: true,
                openAmount: 0.35,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Mossy Corbel Catacomb',
            values: {
                colorway: 'mossy_catacomb',
                accentColor: '#3FB950',
                wallHeight: 3.2,
                topTrimStyle: 'gothic_corbel',
                hasPortcullisAndBraziers: false,
                openAmount: 0.6,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'modular_stone_dungeon_wall',
        'modular_stone_dungeon_corner',
        'dungeon_iron_floor_grate',
        'dungeon_wall_chain_torch'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(
        options.colorway,
        ['crypt_slate', 'obsidian_citadel', 'mossy_catacomb', 'sandstone_vault'],
        'crypt_slate'
    );
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_cornice', 'battlement', 'gothic_corbel'], 'battlement');
    const hasPortcullisAndBraziers =
        options.hasPortcullisAndBraziers !== undefined ? Boolean(options.hasPortcullisAndBraziers) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway,
        accentColor,
        wallHeight,
        topTrimStyle,
        hasPortcullisAndBraziers,
        openAmount,
        nightMode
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
        crypt_slate: {
            stone: '#727B88',
            trim: '#4F5764',
            stoneDark: '#3E444F',
            wood: '#684427',
            iron: '#343A44',
            brass: '#C99A49',
            flame: '#FF9E2C'
        },
        obsidian_citadel: {
            stone: '#484D59',
            trim: '#323640',
            stoneDark: '#262A33',
            wood: '#4B3121',
            iron: '#2A2F38',
            brass: '#D4A24C',
            flame: '#FF7A2F'
        },
        mossy_catacomb: {
            stone: '#647369',
            trim: '#46544B',
            stoneDark: '#37423B',
            wood: '#543C29',
            iron: '#31373E',
            brass: '#B89552',
            flame: '#3FB950'
        },
        sandstone_vault: {
            stone: '#C4A87E',
            trim: '#917855',
            stoneDark: '#6E5A3E',
            wood: '#734B2A',
            iron: '#3A3E46',
            brass: '#D9AE54',
            flame: '#FFAE38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        doorW: 1.12,
        doorH: 1.96,
        doorThick: 0.068,
        doorZ: 0.08,
        portcullisZ: -0.075,
        portcullisH: 1.56,
        portcullisLiftMax: 0.78,
        sillH: 0.055,
        smooth: roleProfile.smoothness || 2.55
    });

    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const bodyTopY = L.wallH - L.corniceH;
    const headerH = bodyTopY - L.doorH;

    const matStone = makeMat('mat_gate_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matTrim = makeMat('mat_gate_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        aoYRange: [0, L.wallH],
        microTexture: true,
        microKind: 'stone'
    });
    const matStoneDark = makeMat('mat_gate_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.87,
        metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_gate_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_gate_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_gate_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_gate_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal(
        'mat_gate_crest_decal',
        (ctx, w, h) => {
            drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
                bgColor: pal.stoneDark,
                primaryColor: pal.brass,
                accentColor: flameHex,
                transparentBg: true
            });
        },
        {
            size: 256,
            roughness: 0.55,
            metalness: 0.22,
            alphaTest: 0.35,
            dayEmissive: '#000000',
            dayEmissiveIntensity: 0.0,
            nightEmissive: flameHex,
            nightEmissiveIntensity: 0.25,
            nightUseAccent: true
        }
    );

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_gate_stone) matByName.mat_gate_stone.color.set(p.stone);
        if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
        if (matByName.mat_gate_stone_dark) matByName.mat_gate_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_gate_wood) matByName.mat_gate_wood.color.set(p.wood);
        if (matByName.mat_gate_iron) matByName.mat_gate_iron.color.set(p.iron);
        if (matByName.mat_gate_brass) matByName.mat_gate_brass.color.set(p.brass);
        if (matByName.mat_gate_flame) {
            matByName.mat_gate_flame.color.set(f);
            setDayEmissive(matByName.mat_gate_flame, f, 0.32);
            setNightEmissive(matByName.mat_gate_flame, f, 1.6);
        }
        if (matByName.mat_gate_crest_decal) {
            setDayEmissive(matByName.mat_gate_crest_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_gate_crest_decal, f, 0.25);
        }
    });

    // 1. Structural 2.000m-locked piers, dado plinths, and inner jamb pilasters
    const pierGeo = makeRoundedBox(sidePierW, bodyTopY, L.wallD, 0.012, {
        segments: 1,
        smoothness: L.smooth,
        flatAxes: ['x']
    });
    const dadoGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(sidePierW - 0.012, L.dadoH, L.wallD + 0.044, 0.014, 1, 2.5)
    );
    const dadoCapGeo = makeRoundedBox(sidePierW - 0.016, 0.055, L.wallD + 0.064, 0.010, 1, 2.5);
    const pilasterGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.13, L.doorH + 0.08, L.wallD + 0.056, 0.014, 1, 2.5)
    );
    const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165, 0.095, L.wallD + 0.088, 0.012, 1, 2.5));
    const jambLinerGeo = makeRoundedBox(0.036, L.doorH - L.sillH, L.wallD - 0.03, 0.008, 1, 2.5);

    const pierMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, bodyTopY * 0.5, 0);
        animGroup.add(pier);
        pierMeshes.push(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX - sgn * 0.004, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const dadoCap = makeMesh(`wall_dado_cap_${tag}`, dadoCapGeo, matStoneDark);
        dadoCap.position.set(pierX - sgn * 0.006, L.dadoH + 0.022, 0);
        animGroup.add(dadoCap);

        const pilasterX = sgn * (L.doorW * 0.5 + 0.065);
        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(pilasterX, (L.doorH + 0.08) * 0.5, 0);
        animGroup.add(pilaster);

        const capital = makeMesh(`wall_pilaster_cap_${tag}`, capitalGeo, matStoneDark);
        capital.position.set(pilasterX, L.doorH + 0.04, 0);
        animGroup.add(capital);

        const jamb = makeMesh(`gate_jamb_liner_${tag}`, jambLinerGeo, matStoneDark);
        jamb.position.set(sgn * (L.doorW * 0.5 - 0.018), L.sillH + (L.doorH - L.sillH) * 0.5, 0);
        animGroup.add(jamb);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    dadoCapGeo.dispose();
    pilasterGeo.dispose();
    capitalGeo.dispose();
    jambLinerGeo.dispose();

    // 2. Threshold sill, lintel header, voussoir arch blocks, and central keystone
    const sill = markNamedPart(
        makeMesh(
            'gate_threshold_sill',
            bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.02, L.sillH, L.wallD + 0.06, 0.010, 1, 2.5)),
            matStoneDark
        )
    );
    sill.position.set(0, L.sillH * 0.5, 0);
    animGroup.add(sill);

    const headerMesh = markNamedPart(
        makeMesh(
            'wall_header',
            makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matStone
        )
    );
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const lintelBeam = makeMesh(
        'gate_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.16, 0.14, L.wallD + 0.062, 0.014, 1, 2.5)),
        matTrim
    );
    lintelBeam.position.set(0, L.doorH + 0.05, 0);
    animGroup.add(lintelBeam);

    const voussoirGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(
            [
                [-0.085, 0.085],
                [0.085, 0.085],
                [0.068, -0.085],
                [-0.068, -0.085]
            ],
            L.wallD + 0.076,
            0.010,
            { axis: 'z', cornerRadius: 0.010 }
        )
    );
    for (const [vi, vx, vy, vrot] of [
        [1, -0.44, L.doorH + 0.06, 0.24],
        [2, -0.23, L.doorH + 0.11, 0.11],
        [3, 0.23, L.doorH + 0.11, -0.11],
        [4, 0.44, L.doorH + 0.06, -0.24]
    ]) {
        const vBlock = makeMesh(`arch_voussoir_${vi}`, voussoirGeo, matTrim);
        vBlock.position.set(vx, vy, 0);
        vBlock.rotation.z = vrot;
        animGroup.add(vBlock);
    }
    voussoirGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(
            [
                [-0.135, 0.16],
                [0.135, 0.16],
                [0.085, -0.15],
                [-0.085, -0.15]
            ],
            L.wallD + 0.098,
            0.012,
            { axis: 'z', cornerRadius: 0.012 }
        )
    );
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matStoneDark));
    keystone.position.set(0, L.doorH + 0.12, 0);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    // Heraldic crest plaque above keystone (front face)
    if (headerH >= 0.36) {
        const plaqueY = Math.min(bodyTopY - 0.16, L.doorH + 0.38);
        const plaque = makeMesh(
            'gate_heraldic_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.26, 0.036, 0.010, 1, 2.5)),
            matTrim
        );
        plaque.position.set(0, plaqueY, L.wallD * 0.5 + 0.012);
        animGroup.add(plaque);
        mountSurfaceDecal('gate_crest_decal', plaque, matCrestDecal, [0.22, 0.20], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // 3. Cornice & Top Trim Style (battlement | gothic_corbel | flat_cornice)
    const cornice = markNamedPart(
        makeMesh(
            'wall_cornice',
            makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, {
                segments: 1,
                smoothness: L.smooth,
                flatAxes: ['x']
            }),
            matTrim
        )
    );
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    if (topTrimStyle === 'battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.26, L.wallD + 0.05, 0.016, 1, 2.5));
        const merlonCapGeo = makeRoundedBox(0.45, 0.048, L.wallD + 0.074, 0.010, 1, 2.5);
        for (const [mi, mx] of [
            [1, -0.71],
            [2, 0.0],
            [3, 0.71]
        ]) {
            const merlon = makeMesh(`cornice_merlon_${mi}`, merlonGeo, matStone);
            merlon.position.set(mx, L.wallH + 0.122, 0);
            const mCap = makeMesh(`cornice_merlon_cap_${mi}`, merlonCapGeo, matStoneDark);
            mCap.position.set(mx, L.wallH + 0.258, 0);
            animGroup.add(merlon, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'gothic_corbel') {
        const corbelGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(
                [
                    [-0.055, 0.08],
                    [0.055, 0.08],
                    [0.038, -0.09],
                    [-0.038, -0.09]
                ],
                0.085,
                0.008,
                { axis: 'z', cornerRadius: 0.008 }
            )
        );
        const corbelXs = [-0.82, -0.41, 0.0, 0.41, 0.82];
        for (const faceZ of [-1, 1]) {
            const fTag = faceZ > 0 ? 'f' : 'b';
            for (let ci = 0; ci < corbelXs.length; ci++) {
                const c = makeMesh(`cornice_corbel_${fTag}_${ci + 1}`, corbelGeo, matStoneDark);
                c.position.set(corbelXs[ci], bodyTopY - 0.07, faceZ * (L.wallD * 0.5 + 0.034));
                animGroup.add(c);
            }
        }
        corbelGeo.dispose();

        const finial = makeMesh(
            'cornice_gothic_finial',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.18, L.wallD - 0.02, 0.016, 1, 2.5)),
            matStoneDark
        );
        finial.position.set(0, L.wallH + 0.082, 0);
        animGroup.add(finial);
    } else {
        const coping = makeMesh(
            'cornice_flat_coping',
            makeRoundedBox(L.wallW - 0.024, 0.048, L.wallD + 0.03, 0.010, 1, 2.5),
            matStoneDark
        );
        coping.position.set(0, L.wallH + 0.018, 0);
        animGroup.add(coping);
    }

    // 4. Anti-tiling chiseled ashlar relief blocks (front + back, inboard of |x| <= 0.86m)
    const ashlarSpecs = [
        [-0.80, 0.92, 1],
        [0.79, 1.44, 1],
        [-0.78, 1.88, 1],
        [0.80, 0.86, -1],
        [-0.79, 1.38, -1],
        [0.78, 1.94, -1]
    ];
    const ashlarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.13, 0.026, 0.008, 1, 2.4));
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSign] = ashlarSpecs[i];
        if (ay < bodyTopY - 0.14) {
            const block = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, i % 2 === 0 ? matTrim : matStoneDark);
            block.position.set(ax, ay, azSign * (L.wallD * 0.5 + 0.008));
            block.rotation.z = (rand() - 0.5) * 0.045;
            animGroup.add(block);
        }
    }
    ashlarGeo.dispose();

    // 5. Double iron-bound oak gate doors (zeroed pivots + offset preview groups)
    const leafW = (L.doorW - 0.096) * 0.5;
    const leafH = L.doorH - L.sillH - 0.035;
    const rHinge = 0.022;
    const rRing = 0.056;
    const rRivet = 0.012;

    const hingeKnuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.11, 8);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW * 0.86, 0.068, L.doorThick + 0.018, 0.008, 1, 2.6));
    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, leafH - 0.16, L.doorThick + 0.012, 0.008, 1, 2.6));
    const rivetGeo = new THREE.SphereGeometry(rRivet, 6, 6);
    const ringGeo = new THREE.TorusGeometry(rRing, 0.011, 6, 12);
    const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.11, L.doorThick + 0.024, 0.008, 1, 2.5));

    const doorOffs = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pivotX = sgn * (L.doorW * 0.5 - 0.044);
        const openAngleY = sgn > 0 ? openAmount * 1.55 : -openAmount * 1.55;
        const limitsY = sgn > 0 ? [0, 105] : [-105, 0];

        const doorPivot = markNamedPart(
            mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [pivotX, L.sillH, L.doorZ], {
                role: 'door_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: limitsY },
                defaultOpenRatio: openAmount
            })
        );
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openAngleY, 0] });
        doorOffs[tag] = doorOff;

        // Leaf extends inward toward x=0 from pivotX: direction = -sgn
        const leafCenterX = -sgn * (leafW * 0.5);
        const leafMesh = markNamedPart(
            makeMesh(
                `gate_door_leaf_${tag}`,
                makeRoundedBox(leafW, leafH, L.doorThick, 0.012, 2, 2.5),
                matWood
            )
        );
        leafMesh.position.set(leafCenterX, leafH * 0.5 + 0.012, 0);
        doorOff.add(leafMesh);

        // Vertical timber stile / center astragal trim
        const stile = makeMesh(`gate_door_stile_${tag}`, braceGeo, matIron);
        stile.position.set(-sgn * (leafW - 0.036), leafH * 0.5 + 0.012, 0);
        doorOff.add(stile);

        // Two heavy iron hinge straps + hinge knuckles on pivot axis + chunky rivets
        for (const [si, sy] of [
            [1, 0.38],
            [2, leafH - 0.36]
        ]) {
            const knuckle = makeMesh(`gate_hinge_knuckle_${tag}_${si}`, hingeKnuckleGeo, matIron);
            knuckle.position.set(0, sy, 0.014);
            doorOff.add(knuckle);

            const strap = makeMesh(`gate_iron_strap_${tag}_${si}`, strapGeo, matIron);
            strap.position.set(-sgn * (leafW * 0.44), sy, 0);
            doorOff.add(strap);

            for (const fz of [-1, 1]) {
                for (const rxFrac of [0.22, 0.52, 0.78]) {
                    const rivet = makeMesh(
                        `gate_rivet_${tag}_${si}_${fz > 0 ? 'f' : 'b'}_${Math.round(rxFrac * 10)}`,
                        rivetGeo,
                        matBrass
                    );
                    rivet.position.set(-sgn * (leafW * rxFrac), sy, fz * (L.doorThick * 0.5 + 0.010));
                    doorOff.add(rivet);
                }
            }
        }

        // Front and rear pull rings + brass lock plate
        const handleX = -sgn * (leafW * 0.78);
        const handleY = 0.92;
        const plate = makeMesh(`gate_lock_plate_${tag}`, escutcheonGeo, matBrass);
        plate.position.set(handleX, handleY, 0);
        doorOff.add(plate);

        for (const fz of [-1, 1]) {
            const ring = makeMesh(`gate_pull_ring_${tag}_${fz > 0 ? 'f' : 'b'}`, ringGeo, matIron);
            ring.position.set(handleX, handleY - 0.035, fz * (L.doorThick * 0.5 + 0.018));
            doorOff.add(ring);
        }
    }
    hingeKnuckleGeo.dispose();
    strapGeo.dispose();
    braceGeo.dispose();
    rivetGeo.dispose();
    ringGeo.dispose();
    escutcheonGeo.dispose();

    // 6. Optional sliding wrought-iron portcullis + twin front torch sconces & rear chain rings
    if (hasPortcullisAndBraziers) {
        const portPivot = markNamedPart(
            mountPivotAtLocal('portcullis_pivot', animGroup, [0, L.sillH + 0.06, L.portcullisZ], {
                role: 'portcullis_slide',
                kind: 'prismatic_slide',
                axes: ['y'],
                slideAxis: [0, 1, 0],
                limitsMeters: { y: [0, L.portcullisLiftMax] },
                defaultOpenRatio: openAmount
            })
        );
        const portOff = makeOffsetGroup(portPivot, 'portcullis_slide_offset', {
            rot: [0, 0, 0],
            pos: [0, openAmount * L.portcullisLiftMax, 0]
        });

        const rBar = 0.016;
        const barGeo = new THREE.CylinderGeometry(rBar, rBar, L.portcullisH, 8);
        const spikeGeo = makeFaceted(new THREE.ConeGeometry(0.022, 0.09, 4));
        const barXs = [-0.42, -0.21, 0.0, 0.21, 0.42];
        for (let bi = 0; bi < barXs.length; bi++) {
            const vBar = makeMesh(`portcullis_bar_${bi + 1}`, barGeo, matIron);
            vBar.position.set(barXs[bi], L.portcullisH * 0.5 + 0.04, 0);
            const spike = makeMesh(`portcullis_spike_${bi + 1}`, spikeGeo, matIron);
            spike.position.set(barXs[bi], 0.02, 0);
            spike.rotation.x = Math.PI;
            portOff.add(vBar, spike);
        }
        barGeo.dispose();
        spikeGeo.dispose();

        const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.12, 0.044, 0.044, 0.008, 1, 2.5));
        for (const [ci, cy] of [
            [1, 0.16],
            [2, L.portcullisH * 0.52],
            [3, L.portcullisH + 0.02]
        ]) {
            const cross = makeMesh(`portcullis_crossbar_${ci}`, crossGeo, matIron);
            cross.position.set(0, cy, 0);
            portOff.add(cross);
        }
        crossGeo.dispose();

        // Twin front wall torch sconces + rear iron chain anchor rings
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.18, 0.028, 0.008, 1, 2.5));
        const cupGeo = new THREE.CylinderGeometry(0.068, 0.040, 0.11, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));
        const rearRingGeo = new THREE.TorusGeometry(0.048, 0.010, 6, 10);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const sy = 1.66;
            const wallFaceZ = L.wallD * 0.5;

            const plateF = makeMesh(`sconce_plate_${tag}`, backplateGeo, matIron);
            plateF.position.set(sx, sy, wallFaceZ + 0.010);
            animGroup.add(plateF);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, sy - 0.03, wallFaceZ + 0.006],
                [sx, sy + 0.06, wallFaceZ + 0.14],
                0.014,
                matIron,
                { embed: 0.015, parent: animGroup }
            );

            const cup = makeMesh(`sconce_cup_${tag}`, cupGeo, matIron);
            cup.position.set(sx, sy + 0.10, wallFaceZ + 0.145);
            animGroup.add(cup);

            const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
            flame.position.set(sx, sy + 0.20, wallFaceZ + 0.145);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(flame);

            // Back-3/4 detail: forged iron mooring ring on rear wall face
            const plateB = makeMesh(`rear_chain_plate_${tag}`, backplateGeo, matIron);
            plateB.position.set(sx, 1.24, -wallFaceZ - 0.010);
            const ringB = makeMesh(`rear_chain_ring_${tag}`, rearRingGeo, matIron);
            ringB.position.set(sx, 1.20, -wallFaceZ - 0.032);
            animGroup.add(plateB, ringB);
        }
        backplateGeo.dispose();
        cupGeo.dispose();
        flameGeo.dispose();
        rearRingGeo.dispose();
    }

    // 7. Standard sockets & pass-through analytical colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.doorH + 0.34, L.wallD * 0.5 + 0.02], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(pierMeshes[0], { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierMeshes[1], { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([headerMesh, cornice], {
        name: 'col_header_cornice',
        type: 'box',
        parentNode: animGroup,
        layer: 'architecture'
    });
    addAutoCollider(doorOffs.l, { name: 'col_door_l', type: 'box', parentNode: doorOffs.l, layer: 'mechanism' });
    addAutoCollider(doorOffs.r, { name: 'col_door_r', type: 'box', parentNode: doorOffs.r, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}