// Asset: castle_curtain_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: static_diorama
// 3-tier medieval fortress curtain wall with crenellated/machicolated/hoarded battlements, arrow slit, courtyard alcove & heraldic banner

export const meta = {
    id: 'castle_curtain_wall',
    name: 'Castle Curtain Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'fortification_parapet'],
    sceneTags: ['castle', 'wall', 'medieval', 'fortress', 'modular', 'battlement', 'stone'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_keep', options: ['granite_keep', 'sandstone_citadel', 'obsidian_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        battlementStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'machicolated', 'hoarded'] },
        hasBannerAndTorch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Keep Wall', values: { colorway: 'granite_keep', accentColor: '', wallHeight: 3.0, battlementStyle: 'crenellated', hasBannerAndTorch: true, nightMode: false } },
        compact_min: { label: 'Low Bare Curtain Wall', values: { colorway: 'granite_keep', accentColor: '', wallHeight: 2.6, battlementStyle: 'crenellated', hasBannerAndTorch: false, nightMode: false } },
        grand_max: { label: 'Tall Hoarded Citadel', values: { colorway: 'sandstone_citadel', accentColor: '', wallHeight: 3.6, battlementStyle: 'hoarded', hasBannerAndTorch: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Watch Night', values: { colorway: 'obsidian_bastion', accentColor: '#FF9E2C', wallHeight: 3.2, battlementStyle: 'machicolated', hasBannerAndTorch: true, nightMode: true } },
        alt_silhouette: { label: 'Sandstone Machicolation', values: { colorway: 'sandstone_citadel', accentColor: '#2F6FD6', wallHeight: 3.4, battlementStyle: 'machicolated', hasBannerAndTorch: false, nightMode: false } }
    },
    relatedAssets: ['castle_corner_watchtower', 'castle_portcullis_gatehouse', 'medieval_ballista_turret', 'courtyard_stone_stairway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_keep', 'sandstone_citadel', 'obsidian_bastion'], 'granite_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const battlementStyle = pick(options.battlementStyle, ['crenellated', 'machicolated', 'hoarded'], 'crenellated');
    const hasBannerAndTorch = options.hasBannerAndTorch !== undefined ? Boolean(options.hasBannerAndTorch) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, battlementStyle, hasBannerAndTorch, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_keep: { stone: '#767E8A', trim: '#545B66', wood: '#7A5130', iron: '#363C45', brass: '#D4A24C', cloth: '#B83242', flame: '#FF9E2C' },
        sandstone_citadel: { stone: '#C4A87E', trim: '#947A56', wood: '#6E4726', iron: '#3A3E46', brass: '#D9AD52', cloth: '#2B5EA8', flame: '#FF9E2C' },
        obsidian_bastion: { stone: '#4B505C', trim: '#343842', wood: '#523828', iron: '#2A2E36', brass: '#C49442', cloth: '#7A2E6E', flame: '#FF7B29' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_keep;
    const clothHex = resolveHex(accentColor, pal.cloth);
    const flameHex = resolveHex(accentColor, pal.flame);

    const extraTopH = battlementStyle === 'hoarded' ? 0.96 : (battlementStyle === 'machicolated' ? 0.56 : 0.48);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.56,
        dadoH: 0.54,
        walkwayThick: 0.14,
        breastworkH: 0.44,
        walkwayY: wallHeight - 0.58,
        totalH: wallHeight + extraTopH,
        buttressX: 0.72,
        buttressW: 0.28,
        buttressD: 0.12
    });

    const matStone = makeMat('mat_castle_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_castle_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.totalH], weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_castle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_castle_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_castle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_castle_cloth', 'cloth_accent', {
        color: clothHex, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matFlame = makeMat('mat_castle_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const heraldryDecalMat = makeCanvasDecal('mat_castle_heraldry_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: clothHex,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5'
        });
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_keep;
        const cHex = rHex(applied.accentColor, p.cloth);
        const fHex = rHex(applied.accentColor, p.flame);
        if (matByName.mat_castle_stone) matByName.mat_castle_stone.color.set(p.stone);
        if (matByName.mat_castle_trim) matByName.mat_castle_trim.color.set(p.trim);
        if (matByName.mat_castle_wood) matByName.mat_castle_wood.color.set(p.wood);
        if (matByName.mat_castle_iron) matByName.mat_castle_iron.color.set(p.iron);
        if (matByName.mat_castle_brass) matByName.mat_castle_brass.color.set(p.brass);
        if (matByName.mat_castle_cloth) matByName.mat_castle_cloth.color.set(cHex);
        if (matByName.mat_castle_flame) {
            matByName.mat_castle_flame.color.set(fHex);
            setDayEmissive(matByName.mat_castle_flame, fHex, 0.32);
            setNightEmissive(matByName.mat_castle_flame, fHex, 1.65);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'wall_plinth_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.10, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    plinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(plinth);

    const dripCap = makeMesh(
        'wall_plinth_dripcap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.075, L.wallD + 0.14, 0.014, 1, 2.5)),
        matTrim
    );
    dripCap.position.set(0, L.dadoH + 0.025, 0);
    animGroup.add(dripCap);

    const shaftH = L.walkwayY - L.dadoH;
    const shaft = markNamedPart(makeMesh(
        'wall_curtain_shaft',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    shaft.position.set(0, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(shaft);

    const buttressH = shaftH - 0.08;
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buttressW, buttressH, L.buttressD, 0.014, 1, 2.5));
    const buttressCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-L.buttressW * 0.52, 0], [L.buttressW * 0.52, 0], [L.buttressW * 0.44, 0.12], [-L.buttressW * 0.44, 0.12]],
        L.buttressD + 0.03, 0.012, { axis: 'z', cornerRadius: 0.01 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`wall_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(sgn * L.buttressX, L.dadoH + buttressH * 0.5, L.wallD * 0.5 + L.buttressD * 0.5 - 0.015);
        animGroup.add(buttress);

        const cap = makeMesh(`wall_buttress_cap_${tag}`, buttressCapGeo, matTrim);
        cap.position.set(sgn * L.buttressX, L.dadoH + buttressH - 0.01, L.wallD * 0.5 + L.buttressD * 0.5 - 0.01);
        animGroup.add(cap);
    }
    buttressGeo.dispose();
    buttressCapGeo.dispose();

    const slitY = L.dadoH + shaftH * 0.52;
    const arrowFrame = markNamedPart(makeMesh(
        'arrow_slit_frame',
        makeRecessedPanel(0.42, 0.92, 0.10, 0.08, 0.072, 0.010),
        matTrim
    ));
    arrowFrame.position.set(0, slitY, L.wallD * 0.5 + 0.045);
    animGroup.add(arrowFrame);

    const slitSlotV = makeMesh('arrow_slit_vertical', makeRoundedBox(0.065, 0.72, 0.026, 0.006, 1, 2.5), matIron);
    slitSlotV.position.set(0, slitY, L.wallD * 0.5 + 0.036);
    const slitSlotH = makeMesh('arrow_slit_crosslet', makeRoundedBox(0.22, 0.065, 0.030, 0.006, 1, 2.5), matIron);
    slitSlotH.position.set(0, slitY + 0.06, L.wallD * 0.5 + 0.038);
    const slitSill = makeMesh('arrow_slit_sill', bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.08, 0.13, 0.012, 1, 2.5)), matTrim);
    slitSill.position.set(0, slitY - 0.48, L.wallD * 0.5 + 0.055);
    const slitKeystone = makeMesh(
        'arrow_slit_keystone',
        bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.09, 0.10], [0.09, 0.10], [0.06, -0.08], [-0.06, -0.08]], 0.13, 0.010, { axis: 'z', cornerRadius: 0.008 })),
        matTrim
    );
    slitKeystone.position.set(0, slitY + 0.48, L.wallD * 0.5 + 0.058);
    animGroup.add(slitSlotV, slitSlotH, slitSill, slitKeystone);

    const rearAlcoveY = L.dadoH + shaftH * 0.46;
    const rearAlcove = markNamedPart(makeMesh(
        'courtyard_alcove_frame',
        makeRecessedPanel(0.96, 1.18, 0.10, 0.10, 0.072, 0.012, { upAxis: '-z' }),
        matTrim
    ));
    rearAlcove.position.set(0, rearAlcoveY, -L.wallD * 0.5 - 0.045);
    animGroup.add(rearAlcove);

    const rearKeystone = makeMesh(
        'courtyard_alcove_keystone',
        bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.11, 0.12], [0.11, 0.12], [0.07, -0.10], [-0.07, -0.10]], 0.13, 0.010, { axis: 'z', cornerRadius: 0.01 })),
        matTrim
    );
    rearKeystone.position.set(0, rearAlcoveY + 0.58, -L.wallD * 0.5 - 0.055);
    animGroup.add(rearKeystone);

    const ashlarSpecs = [
        [-0.36, L.dadoH + 0.28, L.wallD * 0.5 + 0.008, 0.26, 0.14],
        [0.38, L.dadoH + shaftH - 0.28, L.wallD * 0.5 + 0.008, 0.24, 0.13],
        [-0.38, L.dadoH + shaftH - 0.34, L.wallD * 0.5 + 0.008, 0.22, 0.14],
        [0.42, L.dadoH + 0.34, L.wallD * 0.5 + 0.008, 0.25, 0.13],
        [-0.74, L.dadoH + 0.42, -L.wallD * 0.5 - 0.008, 0.24, 0.15],
        [0.74, L.dadoH + shaftH - 0.38, -L.wallD * 0.5 - 0.008, 0.26, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.026, 0.008, 1, 2.4), matTrim);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(stone);
    }

    const walkwayD = L.wallD + 0.34;
    const walkwayZ = -0.12;
    const walkwayDeck = markNamedPart(makeMesh(
        'parapet_walkway_deck',
        makeRoundedBox(L.wallW, L.walkwayThick, walkwayD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    walkwayDeck.position.set(0, L.walkwayY + L.walkwayThick * 0.5, walkwayZ);
    animGroup.add(walkwayDeck);

    const corbelPts = [[0, 0], [0.22, 0], [0.22, -0.09], [0.13, -0.18], [0.06, -0.32], [0, -0.32]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.16, 0.010, { axis: 'x', cornerRadius: 0.008 }));
    for (const [ci, cx] of [-0.68, 0, 0.68].entries()) {
        const corbel = makeMesh(`walkway_corbel_${ci + 1}`, corbelGeo, matTrim);
        corbel.position.set(cx, L.walkwayY + 0.01, -L.wallD * 0.5 - 0.04);
        corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const plankGeo = makeRoundedBox(1.96, 0.036, 0.10, 0.008, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const plank = makeMesh(`walkway_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(0, L.walkwayY + L.walkwayThick + 0.016, -0.14 - i * 0.115);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    const railZ = walkwayZ - walkwayD * 0.5 + 0.05;
    for (const [ri, rx] of [-0.74, 0.74].entries()) {
        const post = makeMesh(`walkway_rail_post_${ri + 1}`, makeRoundedBox(0.055, 0.56, 0.055, 0.008, 1, 2.5), matIron);
        post.position.set(rx, L.walkwayY + L.walkwayThick + 0.27, railZ);
        animGroup.add(post);
    }
    const handrail = makeMesh('walkway_handrail', makeRoundedBox(1.96, 0.052, 0.062, 0.010, 1, 2.5), matWood);
    handrail.position.set(0, L.walkwayY + L.walkwayThick + 0.54, railZ);
    animGroup.add(handrail);

    const breastworkD = 0.24;
    const breastworkZ = L.wallD * 0.5 - breastworkD * 0.5 + 0.03;
    const breastworkY = L.walkwayY + L.walkwayThick + L.breastworkH * 0.5;
    const breastwork = markNamedPart(makeMesh(
        'parapet_breastwork',
        makeRoundedBox(L.wallW, L.breastworkH, breastworkD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matStone
    ));
    breastwork.position.set(0, breastworkY, breastworkZ);
    animGroup.add(breastwork);

    const stringcourse = makeMesh(
        'parapet_stringcourse',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.072, 0.08, 0.010, 1, 2.5)),
        matTrim
    );
    stringcourse.position.set(0, L.walkwayY + L.walkwayThick * 0.5, L.wallD * 0.5 + 0.042);
    animGroup.add(stringcourse);

    if (battlementStyle === 'crenellated' || battlementStyle === 'machicolated') {
        const isMach = battlementStyle === 'machicolated';
        const merlonZ = isMach ? breastworkZ + 0.14 : breastworkZ;
        const merlonH = isMach ? 0.50 : 0.44;
        const merlonBaseY = L.walkwayY + L.walkwayThick + L.breastworkH;

        if (isMach) {
            const machCorbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
                [[0, 0], [0.18, 0], [0.18, -0.08], [0.10, -0.18], [0.04, -0.32], [0, -0.32]],
                0.15, 0.010, { axis: 'x', cornerRadius: 0.008 }
            ));
            for (const [mi, mx] of [-0.75, -0.25, 0.25, 0.75].entries()) {
                const mc = makeMesh(`machicolation_corbel_${mi + 1}`, machCorbelGeo, matTrim);
                mc.position.set(mx, L.walkwayY + L.walkwayThick + 0.04, L.wallD * 0.5 + 0.02);
                animGroup.add(mc);
            }
            machCorbelGeo.dispose();

            const machGallery = markNamedPart(makeMesh(
                'machicolation_gallery',
                makeRoundedBox(L.wallW - 0.008, L.breastworkH + 0.06, 0.16, 0.012, 1, 2.5),
                matStone
            ));
            machGallery.position.set(0, breastworkY + 0.03, merlonZ);
            animGroup.add(machGallery);
        }

        const merlonGeo = makeRoundedBox(0.46, merlonH, breastworkD, 0.014, 1, 2.5);
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.51, 0.075, breastworkD + 0.05, 0.014, 1, 2.6));
        for (const [mi, mx] of [-0.66, 0, 0.66].entries()) {
            const merlon = markNamedPart(makeMesh(`battlement_merlon_${mi + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, merlonBaseY + merlonH * 0.5 - 0.01, merlonZ);
            animGroup.add(merlon);

            const cap = makeMesh(`battlement_merlon_cap_${mi + 1}`, merlonCapGeo, matTrim);
            cap.position.set(mx, merlonBaseY + merlonH + 0.02, merlonZ);
            animGroup.add(cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else {
        const hoardBaseY = L.walkwayY + L.walkwayThick + 0.02;
        const hoardFrontZ = L.wallD * 0.5 + 0.34;
        const joistGeo = makeRoundedBox(0.11, 0.11, 0.68, 0.010, 1, 2.4);
        for (const [ji, jx] of [-0.74, -0.25, 0.25, 0.74].entries()) {
            const joist = makeMesh(`hoarding_joist_${ji + 1}`, joistGeo, matWood);
            joist.position.set(jx, hoardBaseY, L.wallD * 0.5 + 0.08);
            animGroup.add(joist);

            makeStrutBetween(
                `hoarding_brace_${ji + 1}`,
                [jx, hoardBaseY - 0.42, L.wallD * 0.5 - 0.02],
                [jx, hoardBaseY - 0.02, hoardFrontZ - 0.06],
                0.042, matWood, { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
        }
        joistGeo.dispose();

        const hoardWall = markNamedPart(makeMesh(
            'hoarding_timber_wall',
            makeRoundedBox(1.96, 0.72, 0.09, 0.012, 1, 2.4),
            matWood
        ));
        hoardWall.position.set(0, hoardBaseY + 0.38, hoardFrontZ);
        animGroup.add(hoardWall);

        for (const [si, sx] of [-0.46, 0.46].entries()) {
            const port = makeMesh(`hoarding_firing_port_${si + 1}`, makeRecessedPanel(0.32, 0.26, 0.06, 0.04, 0.04, 0.008), matIron);
            port.position.set(sx, hoardBaseY + 0.42, hoardFrontZ + 0.04);
            animGroup.add(port);
        }

        const roofGeo = makeFlaredRoof(1.96, 0.38, 1.08, 0.065, 0.05, { ridgeAxis: 'x' });
        const hoardRoof = markNamedPart(makeMesh('hoarding_timber_roof', roofGeo, matWood));
        hoardRoof.position.set(0, hoardBaseY + 0.74, 0.06);
        animGroup.add(hoardRoof);
    }

    const plaqueZ = battlementStyle === 'machicolated' ? breastworkZ + 0.22 : (battlementStyle === 'hoarded' ? L.wallD * 0.5 + 0.395 : breastworkZ + breastworkD * 0.5 + 0.018);
    const plaqueY = battlementStyle === 'hoarded' ? L.walkwayY + L.walkwayThick + 0.40 : breastworkY;
    const shieldPlaque = markNamedPart(makeMesh(
        'heraldic_shield_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.36, 0.042, 0.012, 1, 2.5)),
        matBrass
    ));
    shieldPlaque.position.set(0, plaqueY, plaqueZ);
    animGroup.add(shieldPlaque);

    mountSurfaceDecal('heraldic_shield_emblem', shieldPlaque, heraldryDecalMat, [0.27, 0.29], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    if (hasBannerAndTorch) {
        const bannerX = -0.38;
        const bannerTopY = L.walkwayY - 0.14;
        const bannerZ = L.wallD * 0.5 + 0.095;
        const rRod = 0.018;

        const bannerRod = markNamedPart(makeMesh(
            'banner_crossbar',
            makeRoundedBox(0.46, rRod * 2, rRod * 2, 0.006, 1, 2.5),
            matIron
        ));
        bannerRod.position.set(bannerX, bannerTopY, bannerZ);
        animGroup.add(bannerRod);

        makeStrutBetween(
            'banner_wall_arm',
            [bannerX, bannerTopY, L.wallD * 0.5 - 0.02],
            [bannerX, bannerTopY, bannerZ],
            0.016, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
        );

        const finialGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));
        for (const sgn of [-1, 1]) {
            const finial = makeMesh(`banner_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            finial.position.set(bannerX + sgn * 0.24, bannerTopY, bannerZ);
            animGroup.add(finial);
        }
        finialGeo.dispose();

        const flagPivot = markNamedPart(mountPivotAtLocal('flag_banner_pivot', animGroup, [bannerX, bannerTopY - 0.015, bannerZ], {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 28], z: [-15, 15] }
        }));
        const bannerGeo = makeSubdividedSheet(0.36, 0.88, 0.012, {
            segX: 5, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.045, pleatAmp: 0.012, pleatCount: 3, centered: false
        });
        const bannerRig = bindAutoSkinByAxis('heraldic_banner_cloth', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: flagPivot
        });
        bannerRig.mesh.receiveShadow = false;

        const sconceY = L.dadoH + shaftH * 0.62;
        const sconceZ = L.wallD * 0.5 + L.buttressD + 0.045;
        const basketGeo = makeFaceted(new THREE.CylinderGeometry(0.068, 0.042, 0.14, 6));
        const handleGeo = new THREE.CylinderGeometry(0.022, 0.016, 0.24, 6);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.buttressX;
            const plate = makeMesh(`sconce_plate_${tag}`, makeRoundedBox(0.09, 0.22, 0.03, 0.008, 1, 2.5), matIron);
            plate.position.set(sx, sconceY, L.wallD * 0.5 + L.buttressD - 0.01);
            animGroup.add(plate);

            makeStrutBetween(
                `sconce_arm_${tag}`,
                [sx, sconceY - 0.04, L.wallD * 0.5 + L.buttressD - 0.02],
                [sx, sconceY + 0.04, sconceZ + 0.04],
                0.016, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
            );

            const handle = makeMesh(`torch_handle_${tag}`, handleGeo, matWood);
            handle.position.set(sx, sconceY + 0.06, sconceZ + 0.05);
            const basket = makeMesh(`torch_basket_${tag}`, basketGeo, matIron);
            basket.position.set(sx, sconceY + 0.16, sconceZ + 0.05);
            const flame = markNamedPart(makeMesh(`torch_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, sconceY + 0.28, sconceZ + 0.05);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(handle, basket, flame);
        }
        basketGeo.dispose();
        handleGeo.dispose();
        flameGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.dadoH + 0.95, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.walkwayY + L.walkwayThick, -0.14], [0, 0, 0], { accepts: ['prop_small', 'character_rider'] });

    addCollider({
        name: 'col_wall_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.walkwayY * 0.5, 0],
        halfExtents: [1.0, L.walkwayY * 0.5, (L.wallD + 0.12) * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_wall_parapet',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.walkwayY + (L.totalH - L.walkwayY) * 0.5, -0.04],
        halfExtents: [1.0, (L.totalH - L.walkwayY) * 0.5, (walkwayD + 0.10) * 0.5],
        layer: 'architecture'
    });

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