// Asset: stone_courtyard_archway | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'stone_courtyard_archway',
    name: 'Stone Courtyard Archway',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.9, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['walkthrough_portal', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['archway', 'courtyard', 'stone', 'medieval', 'gate', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_moss', options: ['limestone_moss', 'sandstone_ivy', 'granite_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.2, step: 0.2 },
        hasLanternsAndVines: { type: 'boolean', group: 'structure', default: true },
        hasIronCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Limestone Moss Arch', values: { colorway: 'limestone_moss', accentColor: '', archSpan: 2.6, hasLanternsAndVines: true, hasIronCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Arch', values: { colorway: 'limestone_moss', accentColor: '', archSpan: 2.2, hasLanternsAndVines: false, hasIronCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Citadel Gate', values: { colorway: 'granite_citadel', accentColor: '', archSpan: 3.2, hasLanternsAndVines: true, hasIronCrest: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Courtyard', values: { colorway: 'sandstone_ivy', accentColor: '#FF9E2C', archSpan: 2.8, hasLanternsAndVines: true, hasIronCrest: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Iron Crest Portal', values: { colorway: 'granite_citadel', accentColor: '#00E5FF', archSpan: 2.4, hasLanternsAndVines: false, hasIronCrest: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'stone_garden_fountain', 'medieval_courtyard_bench', 'iron_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_moss', 'sandstone_ivy', 'granite_citadel'], 'limestone_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 2.2, 3.2, 2.6);
    const hasLanternsAndVines = options.hasLanternsAndVines !== undefined ? Boolean(options.hasLanternsAndVines) : true;
    const hasIronCrest = options.hasIronCrest !== undefined ? Boolean(options.hasIronCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, hasLanternsAndVines, hasIronCrest, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        limestone_moss: {
            stone: '#9399A1', stoneTrim: '#B5BAC0', cobble: '#747B85',
            roof: '#495C70', moss: '#4E9A46', blossom: '#F2C14E',
            iron: '#363C45', brass: '#D4A24C', glow: '#FF9E2C'
        },
        sandstone_ivy: {
            stone: '#C6A984', stoneTrim: '#DFCAA8', cobble: '#9B8263',
            roof: '#8D4938', moss: '#3F8A47', blossom: '#E6687A',
            iron: '#3C3633', brass: '#D9A74A', glow: '#FFAA3B'
        },
        granite_citadel: {
            stone: '#6B737E', stoneTrim: '#8E97A4', cobble: '#505761',
            roof: '#354558', moss: '#3C7F4A', blossom: '#8FD3F4',
            iron: '#2E343D', brass: '#C99846', glow: '#FFB142'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanW = archSpan * S;
    const rArch = spanW * 0.5;
    const pierW = 0.72 * S;
    const pierD = 0.88 * S;
    const pierH = 2.02 * S;
    const totalW = spanW + pierW * 2;
    const wingW = 0.56 * S;
    const wingH = 1.06 * S;
    const wingD = 0.62 * S;
    const plinthH = 0.22 * S;
    const pierBaseY = plinthH - 0.02 * S;
    const impostY = pierBaseY + pierH;
    const spandrelH = rArch + 0.42 * S;
    const friezeY = impostY + spandrelH;
    const capRoofY = friezeY + 0.36 * S;
    const capPitchH = 0.46 * S;

    const L = strictLayout({
        S, spanW, rArch, pierW, pierD, pierH, totalW,
        pierCenterX: rArch + pierW * 0.5,
        wingW, wingH, wingD,
        wingCenterX: totalW * 0.5 + wingW * 0.5 - 0.03 * S,
        plinthW: totalW + wingW * 2 + 0.52 * S,
        plinthH,
        plinthD: pierD + 1.56 * S,
        pierBaseY, impostY, spandrelH,
        archD: pierD - 0.08 * S,
        friezeY, capRoofY, capPitchH,
        capRoofW: totalW + 0.56 * S,
        capRoofD: pierD + 0.52 * S
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matStoneTrim = makeMat('mat_arch_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.82, metalness: 0.02, microKind: 'stone'
    });
    const matCobble = makeMat('mat_arch_cobble', 'stone_mineral', {
        color: pal.cobble, roughness: 0.90, metalness: 0.02
    });
    const matRoof = makeMat('mat_arch_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles'
    });
    const matMoss = makeMat('mat_arch_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.78, metalness: 0.02
    });
    const matBlossom = makeMat('mat_arch_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.52, metalness: 0.02
    });
    const matIron = makeMat('mat_arch_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLanternGlow = makeMat('mat_arch_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.stoneTrim);
        if (matByName.mat_arch_cobble) matByName.mat_arch_cobble.color.set(p.cobble);
        if (matByName.mat_arch_roof) matByName.mat_arch_roof.color.set(p.roof);
        if (matByName.mat_arch_moss) matByName.mat_arch_moss.color.set(p.moss);
        if (matByName.mat_arch_blossom) matByName.mat_arch_blossom.color.set(p.blossom);
        if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
        if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
        if (matByName.mat_arch_lantern_glow) {
            matByName.mat_arch_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_arch_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Courtyard Plinth & Flagstone Walkway ----
    const plinthCurb = makeMesh('courtyard_plinth_curb', makeRoundedBox(L.plinthW + 0.14 * S, 0.08 * S, L.plinthD + 0.14 * S, 0.03 * S, 2, 2.4), matCobble);
    plinthCurb.position.set(0, 0.04 * S, 0);
    animGroup.add(plinthCurb);

    const plinthDeck = markNamedPart(makeMesh('courtyard_plinth_deck', makeRoundedBox(L.plinthW, L.plinthH - 0.04 * S, L.plinthD, 0.05 * S, 2, 2.45), matStone));
    plinthDeck.position.set(0, 0.04 * S + (L.plinthH - 0.04 * S) * 0.5, 0);
    animGroup.add(plinthDeck);

    const flagGeoA = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.05 * S, 0.44 * S, 0.02 * S, 1, 2.5));
    const flagGeoB = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.05 * S, 0.36 * S, 0.02 * S, 1, 2.5));
    const flagstones = [
        [0, 0, flagGeoA], [0, 0.62 * S, flagGeoB], [0, -0.62 * S, flagGeoB],
        [0.58 * S, 0.34 * S, flagGeoB], [-0.58 * S, 0.34 * S, flagGeoB],
        [0.58 * S, -0.34 * S, flagGeoB], [-0.58 * S, -0.34 * S, flagGeoB]
    ];
    for (const [fi, [fx, fz, fGeo]] of flagstones.entries()) {
        const fs = makeMesh(`walkway_flagstone_${fi + 1}`, fGeo, fi % 2 === 0 ? matCobble : matStoneTrim);
        fs.position.set(fx, L.plinthH + 0.008 * S, fz);
        fs.rotation.set((rand() - 0.5) * 0.025, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.025);
        animGroup.add(fs);
    }
    flagGeoA.dispose();
    flagGeoB.dispose();

    // ---- 2. Twin Tapered Stone Piers, Quoins, Capitals & Wing Buttresses ----
    const pierColNodes = { l: [], r: [] };
    const pierShaftGeo = makeRoundedBox(L.pierW, L.pierH, L.pierD, 0.055 * S, 2, 2.45, 0.94);
    const pierBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.18 * S, 0.34 * S, L.pierD + 0.18 * S, 0.045 * S, 2, 2.5));
    const pierPlinthStepGeo = makeRoundedBox(L.pierW + 0.28 * S, 0.14 * S, L.pierD + 0.28 * S, 0.035 * S, 2, 2.5);
    const neckCollarGeo = makeRoundedBox(L.pierW + 0.10 * S, 0.09 * S, L.pierD + 0.10 * S, 0.025 * S, 1, 2.5);
    const impostCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW + 0.22 * S, 0.18 * S, L.pierD + 0.22 * S, 0.04 * S, 2, 2.5));
    const quoinWideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.22 * S, 0.025 * S, 1, 2.5));
    const wingWallGeo = makeRoundedBox(L.wingW, L.wingH, L.wingD, 0.045 * S, 2, 2.45, 0.94);
    const wingCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW + 0.10 * S, 0.13 * S, L.wingD + 0.12 * S, 0.03 * S, 2, 2.5));

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pierCenterX;

        const pStep = makeMesh(`pier_step_${tag}`, pierPlinthStepGeo, matCobble);
        pStep.position.set(px, L.pierBaseY + 0.07 * S, 0);
        const pBase = makeMesh(`pier_base_${tag}`, pierBaseGeo, matStoneTrim);
        pBase.position.set(px, L.pierBaseY + 0.24 * S, 0);
        const pShaft = markNamedPart(makeMesh(`pier_shaft_${tag}`, pierShaftGeo, matStone));
        pShaft.position.set(px, L.pierBaseY + L.pierH * 0.5, 0);
        const pNeck = makeMesh(`pier_neck_${tag}`, neckCollarGeo, matCobble);
        pNeck.position.set(px, L.impostY - 0.22 * S, 0);
        const pCap = markNamedPart(makeMesh(`pier_impost_cap_${tag}`, impostCapGeo, matStoneTrim));
        pCap.position.set(px, L.impostY - 0.09 * S, 0);

        animGroup.add(pStep, pBase, pShaft, pNeck, pCap);
        pierColNodes[tag].push(pStep, pBase, pShaft, pCap);

        // Alternating corner quoins on front & back outer corners
        for (let qi = 0; qi < 4; qi++) {
            const qy = L.pierBaseY + 0.56 * S + qi * 0.34 * S;
            const taperAtQ = 1 - 0.06 * ((qy - L.pierBaseY) / L.pierH);
            const qxOuter = px + sgn * (L.pierW * 0.5 * taperAtQ - 0.07 * S);
            for (const sz of [-1, 1]) {
                const qz = sz * (L.pierD * 0.5 * taperAtQ - 0.06 * S);
                const q = makeMesh(`pier_quoin_${tag}_${qi + 1}_${sz > 0 ? 'f' : 'b'}`, quoinWideGeo, matStoneTrim);
                q.position.set(qxOuter, qy, qz);
                q.rotation.y = (rand() - 0.5) * 0.04;
                animGroup.add(q);
            }
        }

        // Flanking low courtyard wing walls
        const wx = sgn * L.wingCenterX;
        const wWall = markNamedPart(makeMesh(`wing_wall_${tag}`, wingWallGeo, matStone));
        wWall.position.set(wx, L.pierBaseY + L.wingH * 0.5, 0);
        const wCap = makeMesh(`wing_coping_${tag}`, wingCapGeo, matStoneTrim);
        wCap.position.set(wx, L.pierBaseY + L.wingH + 0.05 * S, 0);
        animGroup.add(wWall, wCap);
        pierColNodes[tag].push(wWall, wCap);
    }
    pierShaftGeo.dispose(); pierBaseGeo.dispose(); pierPlinthStepGeo.dispose();
    neckCollarGeo.dispose(); impostCapGeo.dispose(); quoinWideGeo.dispose();
    wingWallGeo.dispose(); wingCapGeo.dispose();

    // ---- 3. Semicircular Stone Arch Spandrel, Voussoirs & Hero Keystone ----
    const spandrelHalfW = L.totalW * 0.5 - 0.04 * S;
    const spandrelPts = [
        [-spandrelHalfW, L.spandrelH],
        [-spandrelHalfW, -0.02 * S],
        [-L.rArch, -0.02 * S]
    ];
    const archSegs = 18;
    for (let i = 0; i <= archSegs; i++) {
        const ang = Math.PI - (i / archSegs) * Math.PI;
        spandrelPts.push([Math.cos(ang) * L.rArch, Math.sin(ang) * L.rArch]);
    }
    spandrelPts.push([L.rArch, -0.02 * S], [spandrelHalfW, -0.02 * S], [spandrelHalfW, L.spandrelH]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.archD, 0.028 * S, { axis: 'z', cornerRadius: 0.025 * S });
    const spandrelMesh = markNamedPart(makeMesh('arch_spandrel_wall', spandrelGeo, matStone));
    spandrelMesh.position.set(0, L.impostY, 0);
    animGroup.add(spandrelMesh);

    const upperColNodes = [spandrelMesh];
    const rVoussoirMid = L.rArch + 0.14 * S;
    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, L.archD + 0.09 * S, 0.026 * S, 1, 2.5, 1.16));
    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, L.archD + 0.16 * S, 0.032 * S, 2, 2.45, 1.22));
    let keystoneMesh = null;

    const vCount = 9;
    for (let vi = 0; vi < vCount; vi++) {
        const t = vi / (vCount - 1);
        const ang = Math.PI * (0.08 + t * 0.84);
        const isKeystone = vi === Math.floor(vCount / 2);
        const vMesh = makeMesh(
            isKeystone ? 'arch_keystone' : `arch_voussoir_${vi + 1}`,
            isKeystone ? keystoneGeo : voussoirGeo,
            isKeystone ? matStoneTrim : (vi % 2 === 0 ? matStoneTrim : matCobble)
        );
        const rPlace = isKeystone ? rVoussoirMid + 0.03 * S : rVoussoirMid;
        vMesh.position.set(Math.cos(ang) * rPlace, L.impostY + Math.sin(ang) * rPlace, 0);
        vMesh.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(vMesh);
        if (isKeystone) keystoneMesh = markNamedPart(vMesh);
    }
    voussoirGeo.dispose();
    keystoneGeo.dispose();

    // 512px Heraldic Keystone Relief Decal (Front & Back)
    const crestDecalMat = makeCanvasDecal('mat_arch_heraldry_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.stoneTrim, primaryColor: pal.brass, accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.18, clipCircle: true });
    if (keystoneMesh) {
        mountSurfaceDecal('keystone_crest_front', keystoneMesh, crestDecalMat, [0.26 * S, 0.26 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });
        mountSurfaceDecal('keystone_crest_back', keystoneMesh, crestDecalMat, [0.26 * S, 0.26 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // ---- 4. Entablature Cornice, Pitched Slate Cap Roof & Stone Orb Finials ----
    const friezeMesh = markNamedPart(makeMesh('arch_entablature_frieze', makeRoundedBox(L.totalW + 0.12 * S, 0.24 * S, L.pierD + 0.06 * S, 0.03 * S, 2, 2.5), matStoneTrim));
    friezeMesh.position.set(0, L.friezeY + 0.10 * S, 0);
    const corniceMesh = markNamedPart(makeMesh('arch_cornice_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.36 * S, 0.16 * S, L.pierD + 0.28 * S, 0.035 * S, 2, 2.45)), matStone));
    corniceMesh.position.set(0, L.friezeY + 0.28 * S, 0);
    const capRoof = markNamedPart(makeMesh('arch_cap_roof', makeFlaredRoof(L.capRoofW, L.capPitchH, L.capRoofD, 0.10 * S, 0.03 * S, { ridgeAxis: 'x' }), matRoof));
    capRoof.position.set(0, L.capRoofY, 0);
    const ridgeBeam = makeMesh('arch_ridge_coping', bakeConvexEdgeHighlight(makeRoundedBox(L.capRoofW + 0.08 * S, 0.13 * S, 0.18 * S, 0.03 * S, 2, 2.5)), matStoneTrim);
    ridgeBeam.position.set(0, L.capRoofY + L.capPitchH + 0.05 * S, 0);
    animGroup.add(friezeMesh, corniceMesh, capRoof, ridgeBeam);
    upperColNodes.push(friezeMesh, corniceMesh, capRoof);

    // Sculpted stone orb finials at cornice ends
    const finialGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.06 * S], [0.08 * S, 0.09 * S],
        [0.06 * S, 0.13 * S], [0.115 * S, 0.20 * S], [0.12 * S, 0.26 * S],
        [0.085 * S, 0.32 * S], [0.03 * S, 0.36 * S], [0, 0.38 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`roof_stone_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matStoneTrim);
        fin.position.set(sgn * (L.capRoofW * 0.44), L.capRoofY + L.capPitchH + 0.08 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // ---- 5. Hero Asymmetric Courtyard Details (Left Stone Planter & Right Mile Bollard) ----
    const planterX = L.wingCenterX;
    const planterZ = L.wingD * 0.5 + 0.28 * S;
    const planterBox = markNamedPart(makeMesh('courtyard_stone_planter', makeRecessedPanel(0.58 * S, 0.36 * S, 0.44 * S, 0.06 * S, 0.12 * S, 0.02 * S, { upAxis: '+y' }), matStoneTrim));
    planterBox.position.set(planterX, L.plinthH + 0.16 * S, planterZ);
    animGroup.add(planterBox);

    const bollardGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.14 * S, 0.10 * S], [0.11 * S, 0.14 * S],
        [0.105 * S, 0.48 * S], [0.125 * S, 0.54 * S], [0.09 * S, 0.62 * S], [0, 0.65 * S]
    ], 12);
    const bollard = markNamedPart(makeMesh('courtyard_stone_bollard', bollardGeo, matCobble));
    bollard.position.set(-L.wingCenterX, L.plinthH - 0.02 * S, L.wingD * 0.5 + 0.34 * S);
    animGroup.add(bollard);
    bollardGeo.dispose();

    // ---- 6. Structure Toggle #1: Wrought-Iron Transom Grille & Ridge Crest ----
    if (hasIronCrest) {
        const transomY = L.impostY + 0.06 * S;
        makeStrutBetween('iron_transom_bar', [-L.rArch - 0.02 * S, transomY, 0], [L.rArch + 0.02 * S, transomY, 0], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const rInnerBar = L.rArch * 0.58;
        const arcPts = [];
        for (let ai = 0; ai <= 14; ai++) {
            const a = Math.PI * (0.04 + (ai / 14) * 0.92);
            arcPts.push([Math.cos(a) * rInnerBar, L.impostY + Math.sin(a) * rInnerBar, 0]);
        }
        const innerArcBar = markNamedPart(makeMesh('iron_transom_arc', makeTaperedTube(arcPts, 0.022 * S, 16, 8), matIron));
        animGroup.add(innerArcBar);

        const spokeAngles = [Math.PI * 0.20, Math.PI * 0.35, Math.PI * 0.50, Math.PI * 0.65, Math.PI * 0.80];
        for (const [si, sa] of spokeAngles.entries()) {
            makeStrutBetween(
                `iron_transom_spoke_${si + 1}`,
                [0, transomY, 0],
                [Math.cos(sa) * (L.rArch + 0.02 * S), L.impostY + Math.sin(sa) * (L.rArch + 0.02 * S), 0],
                0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S }
            );
        }

        const hubGeo = makeLatheProfile([[0, -0.03 * S], [0.12 * S, -0.03 * S], [0.14 * S, 0], [0.12 * S, 0.03 * S], [0, 0.03 * S]], 12);
        const ironHub = makeMesh('iron_transom_rosette', hubGeo, matBrass);
        ironHub.position.set(0, transomY, 0);
        ironHub.rotation.x = Math.PI * 0.5;
        animGroup.add(ironHub);
        hubGeo.dispose();

        const spearGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.03 * S, 0.08 * S], [0.065 * S, 0.16 * S], [0.02 * S, 0.28 * S], [0, 0.34 * S]], 8);
        for (const [ci, cx] of [-0.62 * S, 0, 0.62 * S].entries()) {
            const sp = makeMesh(`iron_ridge_finial_${ci + 1}`, spearGeo, ci === 1 ? matBrass : matIron);
            sp.position.set(cx, L.capRoofY + L.capPitchH + 0.10 * S, 0);
            animGroup.add(sp);
        }
        spearGeo.dispose();
    }

    // ---- 7. Structure Toggle #2: Hanging Lanterns, Climbing Vines & Planter Foliage ----
    if (hasLanternsAndVines) {
        const lanCapGeo = makeLatheProfile([[0, 0], [0.16 * S, 0], [0.12 * S, 0.07 * S], [0.04 * S, 0.13 * S], [0, 0.15 * S]], 6);
        const lanCoreGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.105 * S, 0.18 * S], [0.095 * S, 0.24 * S], [0, 0.24 * S]], 6);
        const lanBaseGeo = makeLatheProfile([[0, 0], [0.03 * S, 0.03 * S], [0.11 * S, 0.07 * S], [0.11 * S, 0.11 * S], [0, 0.11 * S]], 6);
        const wallPlateGeo = makeRoundedBox(0.14 * S, 0.34 * S, 0.05 * S, 0.015 * S, 1, 2.5);

        const lanternSpecs = [
            { tag: 'front_r', px: -L.pierCenterX, pz: L.pierD * 0.5, zDir: 1, mountY: L.pierBaseY + 1.62 * S },
            { tag: 'back_l', px: L.pierCenterX, pz: -L.pierD * 0.5, zDir: -1, mountY: L.pierBaseY + 1.62 * S }
        ];
        for (const ls of lanternSpecs) {
            const plate = makeMesh(`lantern_plate_${ls.tag}`, wallPlateGeo, matIron);
            plate.position.set(ls.px, ls.mountY, ls.pz + ls.zDir * 0.01 * S);
            animGroup.add(plate);

            const armEndZ = ls.pz + ls.zDir * 0.42 * S;
            makeStrutBetween(`lantern_arm_${ls.tag}`, [ls.px, ls.mountY + 0.10 * S, ls.pz], [ls.px, ls.mountY + 0.10 * S, armEndZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });
            makeStrutBetween(`lantern_brace_${ls.tag}`, [ls.px, ls.mountY - 0.12 * S, ls.pz], [ls.px, ls.mountY + 0.10 * S, ls.pz + ls.zDir * 0.26 * S], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });

            const lanZ = ls.pz + ls.zDir * 0.34 * S;
            const lanCapY = ls.mountY - 0.16 * S;
            makeStrutBetween(`lantern_chain_${ls.tag}`, [ls.px, ls.mountY + 0.10 * S, lanZ], [ls.px, lanCapY + 0.12 * S, lanZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

            const cap = makeMesh(`lantern_cap_${ls.tag}`, lanCapGeo, matIron);
            cap.position.set(ls.px, lanCapY, lanZ);
            const core = markNamedPart(makeMesh(`lantern_glow_${ls.tag}`, lanCoreGeo, matLanternGlow, false));
            core.position.set(ls.px, lanCapY - 0.23 * S, lanZ);
            const base = makeMesh(`lantern_base_${ls.tag}`, lanBaseGeo, matBrass);
            base.position.set(ls.px, lanCapY - 0.33 * S, lanZ);
            animGroup.add(cap, core, base);

            for (let ci = 0; ci < 4; ci++) {
                const ca = ci * Math.PI * 0.5 + Math.PI * 0.25;
                const cx = ls.px + Math.cos(ca) * 0.115 * S;
                const cz = lanZ + Math.sin(ca) * 0.115 * S;
                makeStrutBetween(`lantern_cage_${ls.tag}_${ci + 1}`, [cx, lanCapY - 0.24 * S, cz], [cx, lanCapY + 0.01 * S, cz], 0.009 * S, matIron, { parent: animGroup, embed: 0.01 * S });
            }
        }
        lanCapGeo.dispose(); lanCoreGeo.dispose(); lanBaseGeo.dispose(); wallPlateGeo.dispose();

        // Asymmetric climbing ivy vine on left pier & arch shoulder
        const vinePts = [
            [L.pierCenterX + L.pierW * 0.42, L.pierBaseY + 0.35 * S, L.pierD * 0.48],
            [L.pierCenterX + L.pierW * 0.38, L.pierBaseY + 1.05 * S, L.pierD * 0.51],
            [L.pierCenterX + L.pierW * 0.18, L.impostY + 0.08 * S, L.pierD * 0.52],
            [L.rArch * 0.85, L.impostY + L.rArch * 0.68, L.archD * 0.54],
            [L.rArch * 0.36, L.impostY + L.rArch * 1.06, L.archD * 0.54]
        ];
        const vineStem = markNamedPart(makeMesh('courtyard_ivy_vine', makeTaperedTube(vinePts, [0.042 * S, 0.036 * S, 0.032 * S, 0.026 * S, 0.016 * S], 18, 7), matMoss));
        animGroup.add(vineStem);

        const leafPuffGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.85, scaleZ: 0.95 });
        const blossomGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0 });
        for (const [li, [vx, vy, vz]] of vinePts.entries()) {
            const lf = makeMesh(`ivy_leaf_cluster_${li + 1}`, leafPuffGeo, matMoss);
            lf.position.set(vx + (li % 2 === 0 ? 0.04 : -0.05) * S, vy, vz + 0.03 * S);
            lf.rotation.set((rand() - 0.5) * 0.4, (rand() - 0.5) * 0.6, (rand() - 0.5) * 0.4);
            animGroup.add(lf);
            if (li === 1 || li === 3) {
                const bl = makeMesh(`ivy_blossom_${li}`, blossomGeo, matBlossom);
                bl.position.set(vx + 0.06 * S, vy + 0.08 * S, vz + 0.14 * S);
                animGroup.add(bl);
            }
        }

        // Planter cloud-puff bushes inside left courtyard planter
        const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.05 });
        const planterOffsets = [[-0.12 * S, 0.34 * S, 0.02 * S, 1.0], [0.13 * S, 0.32 * S, -0.03 * S, 0.88], [0, 0.44 * S, 0.04 * S, 0.78]];
        for (const [bi, [bx, by, bz, bScale]] of planterOffsets.entries()) {
            const bush = makeMesh(`planter_bush_${bi + 1}`, bushGeo, matMoss);
            bush.position.set(planterX + bx, L.plinthH + by, planterZ + bz);
            bush.scale.setScalar(bScale);
            animGroup.add(bush);
        }
        const pBlossom = makeMesh('planter_blossom_top', blossomGeo, matBlossom);
        pBlossom.position.set(planterX + 0.04 * S, L.plinthH + 0.56 * S, planterZ + 0.10 * S);
        animGroup.add(pBlossom);

        leafPuffGeo.dispose();
        blossomGeo.dispose();
        bushGeo.dispose();
    }

    // ---- 8. Standard Sockets & Walkthrough Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.capRoofY + L.capPitchH + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.pierCenterX, L.pierBaseY + L.pierH * 0.65, L.pierD * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthDeck, { name: 'col_arch_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierColNodes.l, { name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierColNodes.r, { name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(upperColNodes, { name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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