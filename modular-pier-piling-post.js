// Asset: modular_pier_piling_post | Pack: water_river | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-Locked 2.000m Waterfront Pier Segment

export const meta = {
    id: 'modular_pier_piling_post',
    name: 'Modular Pier Piling Post',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'mooring_anchor', 'tiling_pier'],
    sceneTags: ['pier', 'piling', 'dock', 'harbor', 'modular', 'waterfront', 'maritime'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_cedar', options: ['weathered_cedar', 'salt_driftwood', 'harbor_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        hasDockGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Harbor Lantern Pier', values: { colorway: 'weathered_cedar', accentColor: '', postHeight: 1.8, hasLantern: true, hasDockGear: true, nightMode: false } },
        compact_min: { label: 'Low Bare Piling', values: { colorway: 'salt_driftwood', accentColor: '', postHeight: 1.4, hasLantern: false, hasDockGear: false, nightMode: false } },
        grand_max: { label: 'Tall Equipped Quay', values: { colorway: 'harbor_navy', accentColor: '', postHeight: 2.2, hasLantern: true, hasDockGear: true, nightMode: false } },
        night_or_state: { label: 'Night Harbor Beacon', values: { colorway: 'weathered_cedar', accentColor: '#FF9E2C', postHeight: 2.0, hasLantern: true, hasDockGear: false, nightMode: true } },
        alt_silhouette: { label: 'Driftwood Mooring Post', values: { colorway: 'salt_driftwood', accentColor: '#D9433B', postHeight: 1.6, hasLantern: false, hasDockGear: true, nightMode: false } }
    },
    relatedAssets: ['modular_pier_plank_deck', 'modular_harbor_stone_quay', 'modular_river_canal_straight', 'harbor_mooring_bollard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeLatheProfile,
        makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_cedar', 'salt_driftwood', 'harbor_navy'], 'weathered_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postHeight = clamp(options.postHeight, 1.4, 2.2, 1.8);
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const hasDockGear = options.hasDockGear !== undefined ? Boolean(options.hasDockGear) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, postHeight, hasLantern, hasDockGear, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_cedar: {
            woodMain: '#8C5E38', woodDark: '#5B3A21', woodPlank: '#A37146',
            iron: '#363D46', brass: '#D4A24C', rope: '#C8AE7E',
            buoy: '#C93B4B', cream: '#F5EFE2', rubber: '#2D3239',
            barnacle: '#7E868C', glow: '#FF9E2C', glass: '#9AD9F5'
        },
        salt_driftwood: {
            woodMain: '#8A847A', woodDark: '#5B564E', woodPlank: '#A49E92',
            iron: '#3C434B', brass: '#C49A52', rope: '#D1C2A3',
            buoy: '#D9433B', cream: '#F7F3E9', rubber: '#30353C',
            barnacle: '#717B78', glow: '#FFB14A', glass: '#9EDDF2'
        },
        harbor_navy: {
            woodMain: '#475C72', woodDark: '#2E3D4D', woodPlank: '#8E6946',
            iron: '#2E343C', brass: '#DEB156', rope: '#D2BC8E',
            buoy: '#D13F49', cream: '#F4F1E8', rubber: '#252A30',
            barnacle: '#6E7780', glow: '#00E5FF', glass: '#8FD3F4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        deckD: 0.62,
        footingH: 0.14,
        stringerH: 0.16,
        plankH: 0.068,
        deckTopY: 0.368,
        curbH: 0.072,
        curbD: 0.095,
        postX: 0.66,
        postLeftH: postHeight,
        postRightH: Math.max(1.22, postHeight * 0.86),
        rPostBase: 0.142,
        rPostTop: 0.118,
        topRailY: Math.min(postHeight - 0.34, 1.18),
        midRailY: Math.min(postHeight * 0.44, 0.78),
        smoothness: roleProfile.smoothness || 2.4
    });

    const matWoodMain = makeMat('mat_pier_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.postLeftH], weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'bark', aoYRange: [0, L.postLeftH], weathering: 'subtle'
    });
    const matWoodPlank = makeMat('mat_pier_wood_plank', 'wood_natural', {
        color: pal.woodPlank, roughness: 0.72, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.postLeftH]
    });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket'
    });
    const matBuoy = makeMat('mat_pier_buoy', 'primary_surface', {
        color: pal.buoy, roughness: 0.46, metalness: 0.04
    });
    const matCream = makeMat('mat_pier_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.50, metalness: 0.02
    });
    const matRubber = makeMat('mat_pier_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.62, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matBarnacle = makeMat('mat_pier_barnacle', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone'
    });
    const matGlass = makeMat('mat_pier_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_pier_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_pier_berth_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A333E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        drawCivilizationMotif(ctx, 96, h, 'maritime_anchor', {
            transparentBg: true, primaryColor: '#F4EFE2', accentColor: '#D4A24C'
        });
        ctx.fillStyle = '#F5EFE2';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER 04', 102, h * 0.42, w - 122);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('BERTH NORTH', 104, h * 0.72, w - 124);
    }, { width: 320, height: 128, roughness: 0.58, metalness: 0.04, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_wood_main) matByName.mat_pier_wood_main.color.set(p.woodMain);
        if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pier_wood_plank) matByName.mat_pier_wood_plank.color.set(p.woodPlank);
        if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
        if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_buoy) matByName.mat_pier_buoy.color.set(p.buoy);
        if (matByName.mat_pier_barnacle) matByName.mat_pier_barnacle.color.set(p.barnacle);
        if (matByName.mat_pier_glow) {
            matByName.mat_pier_glow.color.set(g);
            setDayEmissive(matByName.mat_pier_glow, g, 0.32);
            setNightEmissive(matByName.mat_pier_glow, g, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Substructure & Deck (flatAxes: ['x'] for seamless tiling)
    const footingMesh = markNamedPart(makeMesh(
        'pier_base_footing',
        makeRoundedBox(L.tileW, L.footingH, L.deckD - 0.08, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodDark
    ));
    footingMesh.position.set(0, L.footingH * 0.5, 0);
    animGroup.add(footingMesh);

    const stringerGeo = makeRoundedBox(L.tileW, L.stringerH, 0.115, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    for (const [si, sz] of [[1, 0.21], [2, -0.21]]) {
        const tag = sz > 0 ? 'front' : 'back';
        const stringer = markNamedPart(makeMesh(`pier_stringer_${tag}`, stringerGeo, matWoodMain));
        stringer.position.set(0, L.footingH + L.stringerH * 0.5, sz);
        animGroup.add(stringer);
    }
    stringerGeo.dispose();

    const deckCore = makeMesh(
        'pier_deck_subslab',
        makeRoundedBox(L.tileW, L.plankH - 0.014, L.deckD - 0.14, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodDark
    );
    deckCore.position.set(0, L.footingH + L.stringerH + (L.plankH - 0.014) * 0.5, 0);
    animGroup.add(deckCore);

    const plankCount = 8;
    const plankStep = 1.94 / plankCount;
    const plankW = plankStep - 0.022;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.plankH, L.deckD, 0.010, 1, L.smoothness));
    const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.016, 6);
    for (let i = 0; i < plankCount; i++) {
        const px = -0.97 + plankStep * (i + 0.5);
        const tiltZ = (rand() - 0.5) * 0.022;
        const plank = makeMesh(`pier_deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWoodPlank : matWoodMain);
        plank.position.set(px, L.footingH + L.stringerH + L.plankH * 0.5, (rand() - 0.5) * 0.008);
        plank.rotation.z = tiltZ;
        animGroup.add(plank);
        if (i === 0 || i === 3 || i === 4 || i === 7) {
            for (const bz of [-0.21, 0.21]) {
                const bolt = makeMesh(`deck_bolt_${i + 1}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matIron, false);
                bolt.position.set(px, L.deckTopY + 0.004, bz);
                animGroup.add(bolt);
            }
        }
    }
    plankGeo.dispose();

    const frontCurb = markNamedPart(makeMesh(
        'pier_front_curb',
        makeRoundedBox(L.tileW, L.curbH, L.curbD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodDark
    ));
    frontCurb.position.set(0, L.deckTopY + L.curbH * 0.5, L.deckD * 0.5 - L.curbD * 0.5 - 0.004);
    animGroup.add(frontCurb);

    // 2. Sculpted Timber Piling Posts (Left Hero Post + Right Mooring Post)
    const buildPilingProfile = (h, rBase, rTop) => makeLatheProfile([
        [0, 0],
        [rBase * 1.06, 0],
        [rBase * 1.08, 0.10],
        [rBase, 0.34],
        [rBase * 0.94, h * 0.52],
        [rTop * 1.02, h - 0.14],
        [rTop, h - 0.045],
        [rTop * 0.82, h],
        [0, h]
    ], 12, null, 38);

    const buildCapProfile = (rCap) => makeLatheProfile([
        [0, 0],
        [rCap * 1.04, 0],
        [rCap * 1.06, 0.022],
        [rCap * 0.94, 0.044],
        [rCap * 0.38, 0.072],
        [0, 0.082]
    ], 12, null, 35);

    const buildBandProfile = (rBand, hBand) => makeLatheProfile([
        [0, -hBand * 0.5],
        [rBand, -hBand * 0.5],
        [rBand + 0.014, -hBand * 0.38],
        [rBand + 0.014, hBand * 0.38],
        [rBand, hBand * 0.5],
        [0, hBand * 0.5]
    ], 12, null, 40);

    const postSpecs = [
        { tag: 'l', x: -L.postX, h: L.postLeftH, rBase: L.rPostBase, rTop: L.rPostTop },
        { tag: 'r', x: L.postX, h: L.postRightH, rBase: L.rPostBase * 0.96, rTop: L.rPostTop * 0.95 }
    ];
    const postMeshes = [];

    for (const ps of postSpecs) {
        const postGeo = buildPilingProfile(ps.h, ps.rBase, ps.rTop);
        const postMesh = markNamedPart(makeMesh(`pier_piling_${ps.tag}`, postGeo, matWoodMain));
        postMesh.position.set(ps.x, 0, 0);
        animGroup.add(postMesh);
        postMeshes.push(postMesh);
        postGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(buildCapProfile(ps.rTop));
        const capMesh = markNamedPart(makeMesh(`piling_cap_${ps.tag}`, capGeo, matBrass));
        capMesh.position.set(ps.x, ps.h - 0.010, 0);
        animGroup.add(capMesh);
        capGeo.dispose();

        const bandYs = [L.deckTopY + 0.16, ps.h - 0.22];
        for (let bi = 0; bi < bandYs.length; bi++) {
            const by = bandYs[bi];
            const tH = by / ps.h;
            const rAtY = ps.rBase * (1 - tH) + ps.rTop * tH;
            const bandGeo = buildBandProfile(rAtY, 0.056);
            const band = makeMesh(`piling_iron_band_${ps.tag}_${bi + 1}`, bandGeo, matIron);
            band.position.set(ps.x, by, 0);
            animGroup.add(band);
            bandGeo.dispose();

            for (let ri = 0; ri < 4; ri++) {
                const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
                const rivet = makeMesh(`band_rivet_${ps.tag}_${bi + 1}_${ri + 1}`, boltGeo, matBrass, false);
                rivet.position.set(ps.x + Math.cos(ang) * (rAtY + 0.015), by, Math.sin(ang) * (rAtY + 0.015));
                rivet.rotation.z = -Math.PI * 0.5;
                rivet.rotation.y = -ang;
                animGroup.add(rivet);
            }
        }

        // Barnacle & waterline collar clusters near base
        for (let ci = 0; ci < 3; ci++) {
            const cAng = (ci * 2.15) + (ps.tag === 'l' ? 0.4 : 1.3);
            const clusGeo = makeFaceted(makeSmoothBlob(0.044 + rand() * 0.016, {
                wSeg: 6, hSeg: 5, amp: 0.24, freq: 2.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: ci * 19 + 7
            }));
            const clus = makeMesh(`piling_barnacle_${ps.tag}_${ci + 1}`, clusGeo, matBarnacle, false);
            clus.position.set(
                ps.x + Math.cos(cAng) * (ps.rBase * 0.92),
                L.footingH + 0.025 + ci * 0.018,
                Math.sin(cAng) * (ps.rBase * 0.92)
            );
            animGroup.add(clus);
            clusGeo.dispose();
        }
    }
    boltGeo.dispose();

    // 3. Continuous 2.000m Horizontal Rails & Structural Knee Braces
    const topRail = markNamedPart(makeMesh(
        'pier_rail_top',
        makeRoundedBox(L.tileW, 0.088, 0.092, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodPlank
    ));
    topRail.position.set(0, L.topRailY, 0);
    animGroup.add(topRail);

    const midRail = markNamedPart(makeMesh(
        'pier_rail_mid',
        makeRoundedBox(L.tileW, 0.064, 0.072, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matWoodMain
    ));
    midRail.position.set(0, L.midRailY, 0);
    animGroup.add(midRail);

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const brace = makeStrutBetween(
            `pier_knee_brace_${tag}`,
            [sgn * L.postX, L.deckTopY + 0.36, -0.02],
            [sgn * (L.postX - 0.34), L.deckTopY + 0.01, -0.02],
            [0.036, 0.036],
            matWoodDark,
            { embed: 0.025, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(brace);

        const rearBrace = makeStrutBetween(
            `pier_rear_brace_${tag}`,
            [sgn * L.postX, L.footingH + 0.06, -0.02],
            [sgn * L.postX, L.deckTopY - 0.02, -0.22],
            [0.028, 0.028],
            matWoodDark,
            { embed: 0.02, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(rearBrace);
    }

    // 4. Cast-Iron Mooring Cleat & Painted Berth Stencil Plaque
    const cleatX = 0.16;
    const cleatZ = L.deckD * 0.5 - L.curbD * 0.5 - 0.004;
    const cleatBase = markNamedPart(makeMesh(
        'mooring_cleat_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.026, 0.072, 0.006, 1, 2.6)),
        matIron
    ));
    cleatBase.position.set(cleatX, L.deckTopY + L.curbH + 0.010, cleatZ);
    animGroup.add(cleatBase);

    const cleatHornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.135, 0.062], [-0.145, 0.042], [-0.048, 0.032], [-0.038, 0.0],
        [0.038, 0.0], [0.048, 0.032], [0.145, 0.042], [0.135, 0.062]
    ], 0.038, 0.006, { axis: 'z', cornerRadius: 0.008 }));
    const cleatHorn = markNamedPart(makeMesh('mooring_cleat_horn', cleatHornGeo, matIron));
    cleatHorn.position.set(cleatX, L.deckTopY + L.curbH + 0.018, cleatZ);
    animGroup.add(cleatHorn);
    cleatHornGeo.dispose();

    const signBoard = markNamedPart(makeMesh(
        'pier_berth_sign_board',
        makeRoundedBox(0.42, 0.16, 0.028, 0.006, 1, 2.5),
        matWoodDark
    ));
    signBoard.position.set(-0.08, L.footingH + L.stringerH * 0.5 + 0.01, L.deckD * 0.5 - 0.018);
    animGroup.add(signBoard);
    mountSurfaceDecal('pier_berth_decal', signBoard, matSignDecal, [0.38, 0.135], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Optional Harbor Storm Lantern (Structure Knob: hasLantern)
    if (hasLantern) {
        const lanX = -L.postX + 0.24;
        const lanTopY = L.postLeftH - 0.10;
        const bracketGeo = makeTaperedTube([
            [-L.postX + 0.08, lanTopY - 0.18, 0.0],
            [-L.postX + 0.16, lanTopY - 0.14, 0.02],
            [-L.postX + 0.24, lanTopY - 0.02, 0.05],
            [lanX, lanTopY + 0.02, 0.06]
        ], [0.022, 0.018, 0.016, 0.014], 12, 8, { profile: 'rect', aspect: 1.1 });
        const bracket = markNamedPart(makeMesh('lantern_iron_bracket', bracketGeo, matIron));
        animGroup.add(bracket);
        bracketGeo.dispose();

        const lanCenterY = lanTopY - 0.16;
        const lanZ = 0.06;
        const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [0.098, 0],
            [0.104, 0.016],
            [0.072, 0.056],
            [0.036, 0.095],
            [0.026, 0.132],
            [0, 0.145]
        ], 8, null, 36));
        const lanHood = markNamedPart(makeMesh('lantern_brass_hood', hoodGeo, matBrass));
        lanHood.position.set(lanX, lanCenterY + 0.075, lanZ);
        animGroup.add(lanHood);
        hoodGeo.dispose();

        const lanBaseGeo = makeLatheProfile([
            [0, 0],
            [0.056, 0],
            [0.084, 0.024],
            [0.082, 0.052],
            [0, 0.052]
        ], 8, null, 36);
        const lanBase = makeMesh('lantern_base_cup', lanBaseGeo, matIron);
        lanBase.position.set(lanX, lanCenterY - 0.115, lanZ);
        animGroup.add(lanBase);
        lanBaseGeo.dispose();

        const lanGlassGeo = new THREE.CylinderGeometry(0.066, 0.060, 0.145, 8);
        const lanGlass = markNamedPart(makeMesh('lantern_glass_globe', lanGlassGeo, matGlass, false));
        lanGlass.position.set(lanX, lanCenterY + 0.008, lanZ);
        animGroup.add(lanGlass);
        lanGlassGeo.dispose();

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 1));
        const lanFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
        lanFlame.position.set(lanX, lanCenterY + 0.006, lanZ);
        lanFlame.scale.set(0.85, 1.35, 0.85);
        animGroup.add(lanFlame);
        flameGeo.dispose();

        for (let ci = 0; ci < 4; ci++) {
            const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
            const bx = lanX + Math.cos(ang) * 0.074;
            const bz = lanZ + Math.sin(ang) * 0.074;
            makeStrutBetween(
                `lantern_cage_bar_${ci + 1}`,
                [bx, lanCenterY - 0.072, bz],
                [bx, lanCenterY + 0.082, bz],
                0.007, matIron, { embed: 0.008, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 6. Optional Mooring Rope, Life Preserver & Dock Fenders (Structure Knob: hasDockGear)
    if (hasDockGear) {
        const ropeCoilGeo = wrapRibbonOnSurface(
            (y) => {
                const tH = y / L.postRightH;
                return (L.rPostBase * 0.96) * (1 - tH) + (L.rPostTop * 0.95) * tH;
            },
            L.topRailY + 0.05,
            Math.min(L.postRightH - 0.14, L.topRailY + 0.26),
            { turns: 3.5, samples: 44, thickness: 0.026, width: 0.028, embed: 0.006, profile: 'round' }
        );
        const ropeCoil = markNamedPart(makeMesh('piling_mooring_coil', ropeCoilGeo, matRope));
        ropeCoil.position.set(L.postX, 0, 0);
        animGroup.add(ropeCoil);
        ropeCoilGeo.dispose();

        const hawserGeo = makeTaperedTube([
            [-L.postX + 0.10, L.topRailY + 0.08, 0.05],
            [-0.24, L.topRailY - 0.16, 0.12],
            [0.24, L.topRailY - 0.18, 0.12],
            [L.postX - 0.10, L.topRailY + 0.08, 0.05]
        ], 0.022, 16, 8, { profile: 'round' });
        const hawser = markNamedPart(makeMesh('pier_hawser_rope', hawserGeo, matRope));
        animGroup.add(hawser);
        hawserGeo.dispose();

        const buoyX = -L.postX;
        const buoyY = L.midRailY + 0.14;
        const buoyZ = L.rPostBase + 0.052;
        const rBuoy = 0.165;
        const buoyGeo = new THREE.TorusGeometry(rBuoy, 0.048, 10, 20);
        const buoyRing = markNamedPart(makeMesh('pier_life_buoy', buoyGeo, matBuoy));
        buoyRing.position.set(buoyX, buoyY, buoyZ);
        animGroup.add(buoyRing);
        buoyGeo.dispose();

        const strapGeo = makeRoundedBox(0.052, 0.108, 0.106, 0.012, 1, 2.4);
        for (let si = 0; si < 4; si++) {
            const sAng = si * Math.PI * 0.5;
            const strap = makeMesh(`buoy_band_${si + 1}`, strapGeo, matCream);
            strap.position.set(buoyX + Math.cos(sAng) * rBuoy, buoyY + Math.sin(sAng) * rBuoy, buoyZ);
            strap.rotation.z = sAng;
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const hook = makeMesh('buoy_brass_hook', makeRoundedBox(0.044, 0.072, 0.085, 0.010, 1, 2.5), matBrass);
        hook.position.set(buoyX, buoyY + rBuoy + 0.02, buoyZ - 0.036);
        animGroup.add(hook);

        const fenderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.13, 0.082, 0.024, 2, 2.4));
        for (const [fi, fx] of [[1, -0.56], [2, 0.56]]) {
            const fender = markNamedPart(makeMesh(`dock_rubber_fender_${fi}`, fenderGeo, matRubber));
            fender.position.set(fx, L.footingH + L.stringerH * 0.5 + 0.02, L.deckD * 0.5 + 0.016);
            animGroup.add(fender);
        }
        fenderGeo.dispose();
    }

    // 7. Standard 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_pier', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_pier', 'modular_wall'] });
    addSocket('top_stack', animGroup, [L.postX, L.postRightH + 0.065, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([footingMesh, frontCurb], { name: 'col_pier_deck', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(postMeshes[0], { name: 'col_piling_l', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(postMeshes[1], { name: 'col_piling_r', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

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