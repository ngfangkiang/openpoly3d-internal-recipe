// Asset: modular_ancient_carved_lintel | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m seamless grid) | Rig: static_diorama
// 3-Tier Ancient Carved Lintel Portal with Corbels, Relief Tablets & Optional Rune Braziers

export const meta = {
    id: 'modular_ancient_carved_lintel',
    name: 'Modular Ancient Carved Lintel',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkthrough_portal', 'tiling_wall'],
    sceneTags: ['ancient', 'temple', 'ruin', 'lintel', 'carved', 'stone', 'modular', 'dungeon', 'archway'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'temple_sandstone', options: ['temple_sandstone', 'obsidian_basalt', 'mossy_limestone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        lintelDepthStyle: { type: 'select', group: 'structure', default: 'carved_corbels', options: ['carved_corbels', 'stepped_monolith', 'minimal_beam'] },
        hasRuneBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Temple Sandstone Lintel',
            values: { colorway: 'temple_sandstone', accentColor: '', wallHeight: 3.0, lintelDepthStyle: 'carved_corbels', hasRuneBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Lintel',
            values: { colorway: 'temple_sandstone', accentColor: '', wallHeight: 2.6, lintelDepthStyle: 'minimal_beam', hasRuneBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Basalt Portal',
            values: { colorway: 'obsidian_basalt', accentColor: '#00E5FF', wallHeight: 3.4, lintelDepthStyle: 'carved_corbels', hasRuneBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Sanctum',
            values: { colorway: 'obsidian_basalt', accentColor: '#FF9E2C', wallHeight: 3.0, lintelDepthStyle: 'stepped_monolith', hasRuneBraziers: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Stepped Ruin',
            values: { colorway: 'mossy_limestone', accentColor: '#3FB950', wallHeight: 3.2, lintelDepthStyle: 'stepped_monolith', hasRuneBraziers: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_ancient_column_wall', 'modular_ruined_flagstone_floor', 'ancient_stone_brazier_pedestal', 'carved_temple_relief_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['temple_sandstone', 'obsidian_basalt', 'mossy_limestone'], 'temple_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const lintelDepthStyle = pick(options.lintelDepthStyle, ['carved_corbels', 'stepped_monolith', 'minimal_beam'], 'carved_corbels');
    const hasRuneBraziers = options.hasRuneBraziers !== undefined ? Boolean(options.hasRuneBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, lintelDepthStyle, hasRuneBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        temple_sandstone: {
            stone: '#C6A97D',
            trim: '#9A7D56',
            darkStone: '#6E583D',
            bronze: '#C99746',
            rune: '#FF9E2C',
            glyphBg: '#B5966B',
            glyphInk: '#59422A'
        },
        obsidian_basalt: {
            stone: '#525A66',
            trim: '#3C434E',
            darkStone: '#2B3038',
            bronze: '#BFA054',
            rune: '#00E5FF',
            glyphBg: '#464E59',
            glyphInk: '#20242B'
        },
        mossy_limestone: {
            stone: '#8B9486',
            trim: '#647061',
            darkStone: '#455144',
            bronze: '#A8894C',
            rune: '#3FB950',
            glyphBg: '#7A8575',
            glyphInk: '#364236'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.temple_sandstone;
    const runeHex = resolveHex(accentColor, pal.rune);
    const sm = clamp(roleProfile.smoothness, 2.3, 2.7, 2.55);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        doorW: 1.14,
        pierW: 0.43,
        plinthH: 0.34,
        lintelH: 0.46,
        lintelD: lintelDepthStyle === 'minimal_beam' ? 0.40 : 0.44,
        corniceH: 0.18,
        doorH: wallHeight - 0.88,
        lintelBotY: wallHeight - 0.88,
        lintelTopY: wallHeight - 0.42,
        friezeH: 0.24
    });

    const matStone = makeMat('mat_lintel_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_lintel_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matDarkStone = makeMat('mat_lintel_recess', 'stone_mineral', {
        color: pal.darkStone,
        roughness: 0.90,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matBronze = makeMat('mat_lintel_bronze', 'metal_hardware', {
        color: pal.bronze,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matRune = makeMat('mat_lintel_rune', 'emissive_core', {
        color: runeHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const reliefDecalMat = makeCanvasDecal('mat_lintel_carving_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.glyphBg;
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.glyphInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.glyphBg,
            primaryColor: pal.glyphInk,
            accentColor: pal.bronze,
            transparentBg: true
        });

        ctx.strokeStyle = pal.glyphInk;
        ctx.lineWidth = 4;
        for (let i = 0; i < 7; i++) {
            const cx = 64 + i * ((w - 128) / 6);
            const cy = h * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx - 18, cy - 22);
            ctx.lineTo(cx + 18, cy - 22);
            ctx.lineTo(cx + 10, cy + 22);
            ctx.lineTo(cx - 10, cy + 22);
            ctx.closePath();
            ctx.stroke();

            ctx.fillStyle = pal.bronze;
            ctx.beginPath();
            ctx.arc(cx, cy, 5, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        width: 512,
        height: 160,
        roughness: 0.86,
        metalness: 0.05,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.temple_sandstone;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_lintel_stone) matByName.mat_lintel_stone.color.set(p.stone);
        if (matByName.mat_lintel_trim) matByName.mat_lintel_trim.color.set(p.trim);
        if (matByName.mat_lintel_recess) matByName.mat_lintel_recess.color.set(p.darkStone);
        if (matByName.mat_lintel_bronze) matByName.mat_lintel_bronze.color.set(p.bronze);
        if (matByName.mat_lintel_rune) {
            matByName.mat_lintel_rune.color.set(r);
            setDayEmissive(matByName.mat_lintel_rune, r, 0.32);
            setNightEmissive(matByName.mat_lintel_rune, r, 1.65);
        }
    });

    const jambGroupL = makeGroup('jamb_assembly_l');
    const jambGroupR = makeGroup('jamb_assembly_r');
    const lintelGroup = makeGroup('lintel_assembly_top');
    animGroup.add(jambGroupL, jambGroupR, lintelGroup);

    const pierGeo = makeRoundedBox(L.pierW, L.lintelBotY, L.wallD, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] });
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.012, L.plinthH, L.wallD + 0.05, 0.014, 1, sm));
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, L.lintelBotY - L.plinthH - 0.14, L.wallD + 0.04, 0.012, 1, sm));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.14, L.wallD + 0.07, 0.014, 1, sm));
    const revealGeo = makeRoundedBox(0.055, L.lintelBotY - 0.04, L.wallD - 0.06, 0.008, 1, sm);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const host = sgn > 0 ? jambGroupL : jambGroupR;
        const pierX = sgn * (L.wallW * 0.5 - L.pierW * 0.5);

        const pier = markNamedPart(makeMesh(`jamb_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, L.lintelBotY * 0.5, 0);
        host.add(pier);

        const plinth = markNamedPart(makeMesh(`jamb_plinth_${tag}`, plinthGeo, matTrim));
        plinth.position.set(pierX - sgn * 0.006, L.plinthH * 0.5, 0);
        host.add(plinth);

        const innerX = sgn * (L.doorW * 0.5 + 0.065);
        const pilaster = markNamedPart(makeMesh(`jamb_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(innerX, L.plinthH + (L.lintelBotY - L.plinthH - 0.14) * 0.5, 0);
        host.add(pilaster);

        const capital = markNamedPart(makeMesh(`jamb_capital_${tag}`, capGeo, matTrim));
        capital.position.set(sgn * (L.doorW * 0.5 + 0.085), L.lintelBotY - 0.07, 0);
        host.add(capital);

        const reveal = makeMesh(`jamb_inner_reveal_${tag}`, revealGeo, matDarkStone);
        reveal.position.set(sgn * (L.doorW * 0.5 + 0.018), L.lintelBotY * 0.5, 0);
        host.add(reveal);

        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const flute = makeMesh(`jamb_flute_${tag}_${zTag}`, makeRoundedBox(0.036, L.lintelBotY - L.plinthH - 0.28, 0.022, 0.006, 1, sm), matDarkStone);
            flute.position.set(innerX, L.plinthH + (L.lintelBotY - L.plinthH - 0.14) * 0.5, zSgn * (L.wallD * 0.5 + 0.022));
            host.add(flute);
        }
    }
    pierGeo.dispose();
    plinthGeo.dispose();
    pilasterGeo.dispose();
    capGeo.dispose();
    revealGeo.dispose();

    const mainLintel = markNamedPart(makeMesh(
        'lintel_main_beam',
        makeRoundedBox(L.wallW, L.lintelH, L.lintelD, 0.016, { segments: 2, smoothness: sm, flatAxes: ['x'] }),
        matStone
    ));
    mainLintel.position.set(0, L.lintelBotY + L.lintelH * 0.5, 0);
    lintelGroup.add(mainLintel);

    const soffitPlate = makeMesh(
        'lintel_soffit_trim',
        makeRoundedBox(L.doorW + 0.08, 0.044, L.lintelD - 0.05, 0.008, 1, sm),
        matDarkStone
    );
    soffitPlate.position.set(0, L.lintelBotY + 0.012, 0);
    lintelGroup.add(soffitPlate);

    const upperFrieze = markNamedPart(makeMesh(
        'wall_upper_frieze',
        makeRoundedBox(L.wallW, L.friezeH, L.wallD + 0.02, 0.012, { segments: 1, smoothness: sm, flatAxes: ['x'] }),
        matStone
    ));
    upperFrieze.position.set(0, L.lintelTopY + L.friezeH * 0.5, 0);
    lintelGroup.add(upperFrieze);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.lintelD + 0.08, 0.016, { segments: 2, smoothness: sm, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    lintelGroup.add(corniceCap);

    const topRidge = makeMesh(
        'cornice_top_capstone',
        bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.036, L.wallD - 0.04, 0.008, 1, sm)),
        matDarkStone
    );
    topRidge.position.set(0, L.wallH - 0.006, 0);
    lintelGroup.add(topRidge);

    const frameW = 1.62;
    const frameH = 0.30;
    const tabletW = 1.46;
    const tabletH = 0.21;
    const lintelMidY = L.lintelBotY + L.lintelH * 0.5;
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.13, 0.16], [0.13, 0.16], [0.09, -0.16], [-0.09, -0.16]],
        0.055,
        0.010,
        { axis: 'z', cornerRadius: 0.010 }
    ));

    for (const zSgn of [-1, 1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const frame = markNamedPart(makeMesh(
            `lintel_frieze_frame_${zTag}`,
            makeRecessedPanel(frameW, frameH, 0.055, 0.048, 0.024, 0.008, { face: zSgn > 0 ? '+z' : '-z' }),
            matTrim
        ));
        frame.position.set(0, lintelMidY, zSgn * (L.lintelD * 0.5 + 0.012));
        lintelGroup.add(frame);

        const tablet = markNamedPart(makeMesh(
            `lintel_relief_tablet_${zTag}`,
            makeRoundedBox(tabletW, tabletH, 0.028, 0.006, 1, sm),
            matStone
        ));
        tablet.position.set(0, lintelMidY, zSgn * (L.lintelD * 0.5 + 0.020));
        lintelGroup.add(tablet);

        mountSurfaceDecal(
            `lintel_carving_decal_${zTag}`,
            tablet,
            reliefDecalMat,
            [tabletW * 0.94, tabletH * 0.88],
            { face: zSgn > 0 ? '+z' : '-z', surfaceOffset: 0.0045, conformToSurface: false, parent: lintelGroup }
        );

        const keystone = markNamedPart(makeMesh(`lintel_keystone_${zTag}`, keystoneGeo, matTrim));
        keystone.position.set(0, lintelMidY + 0.02, zSgn * (L.lintelD * 0.5 + 0.036));
        lintelGroup.add(keystone);

        const keystoneRune = makeMesh(
            `lintel_keystone_rune_${zTag}`,
            makeFaceted(new THREE.OctahedronGeometry(0.034, 0)),
            matRune,
            false
        );
        keystoneRune.scale.set(0.75, 1.35, 0.45);
        keystoneRune.position.set(0, lintelMidY + 0.02, zSgn * (L.lintelD * 0.5 + 0.068));
        lintelGroup.add(keystoneRune);
    }
    keystoneGeo.dispose();

    const rosetteGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.048, 0.0], [0.0, 0.048], [0.048, 0.0], [0.0, -0.048]],
        0.026,
        0.006,
        { axis: 'z', cornerRadius: 0.006 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const ros = makeMesh(`lintel_rosette_${tag}_${zTag}`, rosetteGeo, matBronze);
            ros.position.set(sgn * 0.88, lintelMidY, zSgn * (L.lintelD * 0.5 + 0.010));
            lintelGroup.add(ros);
        }

        const clampBar = makeMesh(`top_bronze_clamp_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.028, 0.075, 0.006, 1, sm)), matBronze);
        clampBar.position.set(sgn * 0.62, L.wallH + 0.004, 0);
        lintelGroup.add(clampBar);
    }
    rosetteGeo.dispose();

    if (lintelDepthStyle === 'carved_corbels') {
        const corbelPts = [
            [0.0, 0.0],
            [0.24, 0.0],
            [0.24, -0.09],
            [0.16, -0.14],
            [0.14, -0.24],
            [0.06, -0.32],
            [0.0, -0.36]
        ];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.14, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                const corbel = markNamedPart(makeMesh(`lintel_corbel_${tag}_${zTag}`, corbelGeo, matTrim));
                corbel.position.set(sgn * (L.doorW * 0.5 + 0.02), L.lintelBotY + 0.02, zSgn * (L.wallD * 0.5 - 0.02));
                if (sgn > 0) corbel.rotation.y = Math.PI;
                lintelGroup.add(corbel);
            }
        }
        corbelGeo.dispose();

        const dentilGeo = makeRoundedBox(0.085, 0.068, 0.048, 0.006, 1, sm);
        for (let i = 0; i < 9; i++) {
            const dx = -0.84 + i * 0.21;
            for (const zSgn of [-1, 1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                const dentil = makeMesh(`cornice_dentil_${i + 1}_${zTag}`, dentilGeo, matTrim);
                dentil.position.set(dx, L.wallH - L.corniceH - 0.032, zSgn * (L.wallD * 0.5 + 0.028));
                lintelGroup.add(dentil);
            }
        }
        dentilGeo.dispose();
    } else if (lintelDepthStyle === 'stepped_monolith') {
        const stepBand = markNamedPart(makeMesh(
            'lintel_stepped_architrave',
            bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.11, L.lintelD + 0.06, 0.012, 1, sm)),
            matTrim
        ));
        stepBand.position.set(0, L.lintelTopY + 0.03, 0);
        lintelGroup.add(stepBand);

        const crenelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.095, L.wallD + 0.06, 0.010, 1, sm));
        for (let i = 0; i < 5; i++) {
            const cx = -0.76 + i * 0.38;
            const block = makeMesh(`frieze_metope_${i + 1}`, crenelGeo, matTrim);
            block.position.set(cx, L.lintelTopY + L.friezeH * 0.58, 0);
            lintelGroup.add(block);
        }
        crenelGeo.dispose();
    }

    const ashlarSpecs = [
        [-0.82, 0.72, 1],
        [0.80, 1.18, 1],
        [-0.81, 1.56, 1],
        [0.82, 0.78, -1],
        [-0.80, 1.24, -1],
        [0.81, 1.62, -1]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.006, 1, sm);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, azSgn] = ashlarSpecs[i];
        if (ay < L.lintelBotY - 0.16) {
            const block = makeMesh(`jamb_ashlar_${i + 1}`, ashlarGeo, matTrim);
            block.position.set(ax, ay, azSgn * (L.wallD * 0.5 + 0.006));
            block.rotation.z = (rand() - 0.5) * 0.035;
            (ax > 0 ? jambGroupL : jambGroupR).add(block);
        }
    }
    ashlarGeo.dispose();

    if (hasRuneBraziers) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.16, 0.12, 0.010, 1, sm));
        const bowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.065, 0.14, 0.014, 2, sm, 1.24));
        const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.052, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const host = sgn > 0 ? jambGroupL : jambGroupR;
            const bx = sgn * 0.78;
            const by = Math.min(L.lintelBotY - 0.42, 1.68);
            const bz = L.wallD * 0.5 + 0.055;

            const bracket = markNamedPart(makeMesh(`brazier_bracket_${tag}`, bracketGeo, matBronze));
            bracket.position.set(bx, by, bz);
            host.add(bracket);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(bx, by + 0.095, bz + 0.035);
            host.add(bowl);

            const crystal = markNamedPart(makeMesh(`brazier_rune_ember_${tag}`, crystalGeo, matRune, false));
            crystal.scale.set(0.85, 1.25, 0.85);
            crystal.position.set(bx, by + 0.165, bz + 0.035);
            crystal.rotation.y = sgn * 0.4;
            host.add(crystal);
        }
        bracketGeo.dispose();
        bowlGeo.dispose();
        crystalGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.12], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(jambGroupL, { name: 'col_jamb_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(jambGroupR, { name: 'col_jamb_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lintelGroup, { name: 'col_lintel_top', type: 'box', parentNode: animGroup, layer: 'architecture' });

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