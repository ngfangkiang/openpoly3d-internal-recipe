// Asset: mosque_dome | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Vinyl-Chibi Miniature Diorama

export const meta = {
    id: 'mosque_dome',
    name: 'Grand Mosque Dome',
    pack: 'arabian_bazaar',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'mosque', 'dome', 'arabian', 'architecture', 'cultural', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'turquoise_gold', options: ['turquoise_gold', 'emerald_marble', 'sapphire_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasMinaretAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Turquoise & Gold Dome', values: { colorway: 'turquoise_gold', accentColor: '', domeHeight: 1.0, hasMinaretAndLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sanctuary', values: { colorway: 'sapphire_sand', accentColor: '', domeHeight: 0.8, hasMinaretAndLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Emerald Dome', values: { colorway: 'emerald_marble', accentColor: '', domeHeight: 1.25, hasMinaretAndLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Courtyard', values: { colorway: 'turquoise_gold', accentColor: '#FF9E2C', domeHeight: 1.05, hasMinaretAndLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Pavilion Dome', values: { colorway: 'emerald_marble', accentColor: '#FFBE42', domeHeight: 1.15, hasMinaretAndLanterns: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arabian_courtyard_fountain', 'bazaar_spice_stall', 'caravanserai_arch_gate', 'desert_palm_oasis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['turquoise_gold', 'emerald_marble', 'sapphire_sand'], 'turquoise_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeHeight = clamp(options.domeHeight, 0.8, 1.25, 1.0);
    const hasMinaretAndLanterns = options.hasMinaretAndLanterns !== undefined ? Boolean(options.hasMinaretAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, domeHeight, hasMinaretAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        turquoise_gold: { plaster: '#F3E8D4', stone: '#CBB898', dome: '#1E8A8C', trim: '#D9A74A', wood: '#6E4726', cloth: '#C94B3B', glow: '#FF9E2C' },
        emerald_marble: { plaster: '#F4F1EA', stone: '#B9B5AA', dome: '#1E7A56', trim: '#D8AB4E', wood: '#5A3B22', cloth: '#2D6A8E', glow: '#FFBE42' },
        sapphire_sand: { plaster: '#EFE0C4', stone: '#B89B74', dome: '#25589B', trim: '#E0B254', wood: '#643E20', cloth: '#B85A2C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.turquoise_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hallW = 4.2 * S;
    const hallH = 2.45 * S;
    const hallD = 4.2 * S;
    const plinthLowerH = 0.20 * S;
    const plinthUpperH = 0.16 * S;
    const plinthTopY = plinthLowerH + plinthUpperH - 0.02 * S;
    const wallBaseY = plinthTopY - 0.02 * S;
    const roofDeckY = wallBaseY + hallH - 0.02 * S;
    const drumH = (0.78 * domeHeight) * S;
    const rDrum = 1.48 * S;
    const domeBaseY = roofDeckY + drumH - 0.03 * S;
    const rDome = 1.56 * S;
    const domeH = (1.72 * domeHeight) * S;
    const finialBaseY = domeBaseY + domeH - 0.03 * S;
    const finialH = 0.72 * S;

    const L = strictLayout({
        S,
        domeHeight,
        hasMinaretAndLanterns,
        plinthLowerW: 5.55 * S, plinthLowerH, plinthLowerD: 5.55 * S,
        plinthUpperW: 5.05 * S, plinthUpperH, plinthUpperD: 5.05 * S,
        plinthTopY,
        hallW, hallH, hallD, wallBaseY, roofDeckY,
        rDrum, drumH, domeBaseY, rDome, domeH,
        finialBaseY, finialH, finialTopY: finialBaseY + finialH,
        rCornerDome: 0.44 * S, cornerDomeH: 0.56 * S,
        rMinaret: 0.42 * S, minaretH: (4.65 + 0.55 * domeHeight) * S
    });

    const matPlaster = makeMat('mat_mosque_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.85, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_mosque_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDome = makeMat('mat_mosque_dome', 'primary_surface', {
        color: pal.dome, roughness: 0.24, metalness: 0.14, clearcoat: 0.36, clearcoatRoughness: 0.18,
        microKind: 'roof_tiles', normalScale: 0.35
    });
    const matBrass = makeMat('mat_mosque_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_mosque_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matCloth = makeMat('mat_mosque_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFoliage = makeMat('mat_mosque_foliage', 'primary_surface', {
        color: '#4E9A44', roughness: 0.82, metalness: 0.02
    });
    const matGlow = makeMat('mat_mosque_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.turquoise_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mosque_plaster) matByName.mat_mosque_plaster.color.set(p.plaster);
        if (matByName.mat_mosque_stone) matByName.mat_mosque_stone.color.set(p.stone);
        if (matByName.mat_mosque_dome) matByName.mat_mosque_dome.color.set(p.dome);
        if (matByName.mat_mosque_brass) matByName.mat_mosque_brass.color.set(p.trim);
        if (matByName.mat_mosque_wood) matByName.mat_mosque_wood.color.set(p.wood);
        if (matByName.mat_mosque_cloth) matByName.mat_mosque_cloth.color.set(p.cloth);
        if (matByName.mat_mosque_lantern_glow) {
            matByName.mat_mosque_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_mosque_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_mosque_lantern_glow, g, 1.45);
        }
    });

    const plinthLower = markNamedPart(makeMesh('mosque_plinth_lower', makeRoundedBox(L.plinthLowerW, L.plinthLowerH, L.plinthLowerD, 0.07 * S, 2, 2.45), matStone));
    plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
    const plinthUpper = makeMesh('mosque_plinth_upper', makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.06 * S, 2, 2.45), matPlaster);
    plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthLower, plinthUpper);

    const step1 = makeMesh('entry_step_lower', makeRoundedBox(1.75 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.5), matStone);
    step1.position.set(0, L.plinthLowerH * 0.5 + 0.01 * S, L.plinthUpperD * 0.5 + 0.12 * S);
    const step2 = makeMesh('entry_step_upper', makeRoundedBox(1.48 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.5), matStone);
    step2.position.set(0, L.plinthTopY - 0.05 * S, L.hallD * 0.5 + 0.18 * S);
    animGroup.add(step1, step2);

    const hallBody = markNamedPart(makeMesh('mosque_hall_body', makeRoundedBox(L.hallW, L.hallH, L.hallD, 0.08 * S, 2, 2.45, 0.93), matPlaster));
    hallBody.position.set(0, L.wallBaseY + L.hallH * 0.5, 0);
    animGroup.add(hallBody);

    const hallDado = makeMesh('mosque_hall_dado', makeRoundedBox(L.hallW + 0.10 * S, 0.48 * S, L.hallD + 0.10 * S, 0.05 * S, 2, 2.5), matStone);
    hallDado.position.set(0, L.wallBaseY + 0.24 * S, 0);
    const hallCornice = markNamedPart(makeMesh('mosque_roof_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.hallW * 0.96, 0.22 * S, L.hallD * 0.96, 0.05 * S, 2, 2.5)), matStone));
    hallCornice.position.set(0, L.roofDeckY - 0.04 * S, 0);
    const roofDeck = makeMesh('mosque_roof_deck', makeRoundedBox(L.hallW * 0.88, 0.10 * S, L.hallD * 0.88, 0.03 * S, 2, 2.5), matPlaster);
    roofDeck.position.set(0, L.roofDeckY + 0.04 * S, 0);
    animGroup.add(hallDado, hallCornice, roofDeck);

    const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.14 * S, 0.03 * S, 1, 2.5));
    const merlonZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.22 * S, 0.24 * S, 0.03 * S, 1, 2.5));
    const edgeSpan = L.hallW * 0.44;
    for (const sgn of [-1, 1]) {
        for (let i = -2; i <= 2; i++) {
            const mx = i * 0.56 * S;
            const mf = makeMesh(`parapet_merlon_z_${sgn > 0 ? 'f' : 'b'}_${i + 2}`, merlonGeo, matPlaster);
            mf.position.set(mx, L.roofDeckY + 0.14 * S, sgn * edgeSpan);
            const ms = makeMesh(`parapet_merlon_x_${sgn > 0 ? 'l' : 'r'}_${i + 2}`, merlonZGeo, matPlaster);
            ms.position.set(sgn * edgeSpan, L.roofDeckY + 0.14 * S, mx);
            animGroup.add(mf, ms);
        }
    }
    merlonGeo.dispose();
    merlonZGeo.dispose();

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.hallH + 0.06 * S, 0.42 * S, 0.05 * S, 2, 2.5, 0.94));
    const cornerDomePts = [
        [0, 0],
        [L.rCornerDome * 0.88, 0],
        [L.rCornerDome * 0.96, L.cornerDomeH * 0.18],
        [L.rCornerDome * 1.02, L.cornerDomeH * 0.40],
        [L.rCornerDome * 0.82, L.cornerDomeH * 0.68],
        [L.rCornerDome * 0.42, L.cornerDomeH * 0.88],
        [L.rCornerDome * 0.12, L.cornerDomeH * 0.97],
        [0, L.cornerDomeH]
    ];
    const cornerDomeGeo = makeLatheProfile(cornerDomePts, 16);
    const cornerSpireGeo = makeLatheProfile([
        [0, 0], [0.05 * S, 0.02 * S], [0.07 * S, 0.09 * S], [0.03 * S, 0.17 * S], [0.015 * S, 0.28 * S], [0, 0.30 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pil = makeMesh(`corner_pilaster_${tag}`, pilasterGeo, matStone);
            pil.position.set(sx * (L.hallW * 0.47), L.wallBaseY + L.hallH * 0.5, sz * (L.hallD * 0.47));
            animGroup.add(pil);

            if (!(L.hasMinaretAndLanterns && sx < 0 && sz < 0)) {
                const cdBaseY = L.roofDeckY + 0.06 * S;
                const cd = makeMesh(`corner_dome_${tag}`, cornerDomeGeo, matDome);
                cd.position.set(sx * (L.hallW * 0.39), cdBaseY, sz * (L.hallD * 0.39));
                const cs = makeMesh(`corner_spire_${tag}`, cornerSpireGeo, matBrass);
                cs.position.set(sx * (L.hallW * 0.39), cdBaseY + L.cornerDomeH - 0.02 * S, sz * (L.hallD * 0.39));
                animGroup.add(cd, cs);
            }
        }
    }
    pilasterGeo.dispose();
    cornerDomeGeo.dispose();
    cornerSpireGeo.dispose();

    const drumPts = [
        [0, -0.06 * S],
        [L.rDrum * 1.07, -0.06 * S],
        [L.rDrum * 1.07, 0.12 * S],
        [L.rDrum * 1.00, 0.16 * S],
        [L.rDrum * 0.97, L.drumH - 0.12 * S],
        [L.rDrum * 1.05, L.drumH - 0.08 * S],
        [L.rDrum * 1.05, L.drumH + 0.02 * S],
        [0, L.drumH + 0.02 * S]
    ];
    const drumMesh = markNamedPart(makeMesh('mosque_dome_drum', makeLatheProfile(drumPts, 24), matPlaster));
    drumMesh.position.set(0, L.roofDeckY, 0);
    animGroup.add(drumMesh);

    const drumBand = makeMesh('mosque_drum_brass_band', makeLatheProfile([
        [0, 0], [L.rDrum * 1.07, 0], [L.rDrum * 1.08, 0.04 * S], [L.rDrum * 1.07, 0.09 * S], [0, 0.09 * S]
    ], 24), matBrass);
    drumBand.position.set(0, L.roofDeckY + L.drumH - 0.11 * S, 0);
    animGroup.add(drumBand);

    const clerestoryFrameGeo = makeRecessedPanel(0.38 * S, 0.44 * S, 0.12 * S, 0.05 * S, 0.06 * S, 0.012 * S);
    const clerestoryGlowGeo = makeRoundedBox(0.24 * S, 0.30 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const drumWinY = L.roofDeckY + L.drumH * 0.48;
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const rWin = L.rDrum * 0.99;
        const wx = Math.sin(ang) * rWin;
        const wz = Math.cos(ang) * rWin;
        const cf = makeMesh(`drum_win_frame_${i + 1}`, clerestoryFrameGeo, matStone);
        cf.position.set(wx, drumWinY, wz);
        cf.rotation.y = ang;
        const cg = makeMesh(`drum_win_glow_${i + 1}`, clerestoryGlowGeo, matGlow, false);
        cg.position.set(Math.sin(ang) * (rWin + 0.01 * S), drumWinY, Math.cos(ang) * (rWin + 0.01 * S));
        cg.rotation.y = ang;
        animGroup.add(cf, cg);
    }
    clerestoryFrameGeo.dispose();
    clerestoryGlowGeo.dispose();

    const evalDomeRadius = (t) => {
        if (t <= 0) return L.rDome * 0.95;
        if (t >= 1) return 0;
        const swell = Math.sin(Math.pow(t, 0.72) * Math.PI * 0.96);
        const onionBulge = 1 + 0.09 * Math.sin(t * Math.PI * 1.35) * (1 - t);
        const pointPinch = Math.pow(1 - t, 0.48);
        return L.rDome * Math.max(0.01, (0.95 * (1 - t) * (1 - t) + 1.06 * swell * pointPinch) * onionBulge * 0.88);
    };

    const domePairs = [[0, -0.04 * S], [L.rDome * 0.96, -0.04 * S]];
    const domeSteps = 14;
    for (let i = 0; i <= domeSteps; i++) {
        const t = i / domeSteps;
        const r = i === domeSteps ? 0 : evalDomeRadius(t);
        domePairs.push([r, t * L.domeH]);
    }
    const heroDome = markNamedPart(makeMesh('hero_mosque_dome', makeLatheProfile(domePairs, 28), matDome));
    heroDome.position.set(0, L.domeBaseY, 0);
    animGroup.add(heroDome);

    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const ribPts = [];
        const ribRadii = [];
        for (let j = 0; j <= 10; j++) {
            const t = 0.03 + (j / 10) * 0.92;
            const r = evalDomeRadius(t) + 0.018 * S;
            ribPts.push([Math.sin(ang) * r, L.domeBaseY + t * L.domeH, Math.cos(ang) * r]);
            ribRadii.push((0.034 - 0.016 * t) * S);
        }
        const rib = makeMesh(`dome_rib_${i + 1}`, makeTaperedTube(ribPts, ribRadii, 12, 6, { capEnds: true }), matBrass);
        animGroup.add(rib);
    }

    const finialPts = [
        [0, 0],
        [0.18 * S, 0],
        [0.14 * S, 0.06 * S],
        [0.05 * S, 0.12 * S],
        [0.12 * S, 0.21 * S],
        [0.045 * S, 0.30 * S],
        [0.095 * S, 0.39 * S],
        [0.035 * S, 0.47 * S],
        [0.025 * S, 0.62 * S],
        [0, 0.66 * S]
    ];
    const finialSpire = markNamedPart(makeMesh('dome_finial_spire', makeLatheProfile(finialPts, 14), matBrass));
    finialSpire.position.set(0, L.finialBaseY, 0);
    animGroup.add(finialSpire);

    const crescentPts = [];
    const crescentRadii = [];
    const rCresc = 0.14 * S;
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const a = -Math.PI * 0.82 + u * Math.PI * 1.64;
        crescentPts.push([Math.sin(a) * rCresc, L.finialBaseY + 0.68 * S - Math.cos(a) * rCresc, 0]);
        crescentRadii.push((0.012 + 0.026 * Math.sin(u * Math.PI)) * S);
    }
    const crescentMesh = markNamedPart(makeMesh('dome_crescent_finial', makeTaperedTube(crescentPts, crescentRadii, 12, 6, { capEnds: true }), matBrass));
    animGroup.add(crescentMesh);

    const portalBlock = markNamedPart(makeMesh('mosque_front_portal', makeRoundedBox(1.88 * S, L.hallH + 0.28 * S, 0.44 * S, 0.06 * S, 2, 2.5), matPlaster));
    portalBlock.position.set(0, L.wallBaseY + (L.hallH + 0.28 * S) * 0.5, L.hallD * 0.5 + 0.06 * S);
    const portalRecess = makeMesh('mosque_portal_recess', makeRecessedPanel(1.36 * S, 1.88 * S, 0.28 * S, 0.12 * S, 0.20 * S, 0.02 * S), matStone);
    portalRecess.position.set(0, L.wallBaseY + 0.96 * S, L.hallD * 0.5 + 0.18 * S);
    const portalDoor = markNamedPart(makeMesh('mosque_portal_door', makeRoundedBox(1.06 * S, 1.60 * S, 0.08 * S, 0.02 * S, 2, 2.5), matWood));
    portalDoor.position.set(0, L.wallBaseY + 0.84 * S, L.hallD * 0.5 + 0.16 * S);
    const doorSeam = makeMesh('portal_door_seam', makeRoundedBox(0.05 * S, 1.56 * S, 0.09 * S, 0.01 * S, 1, 2.5), matBrass);
    doorSeam.position.set(0, L.wallBaseY + 0.84 * S, L.hallD * 0.5 + 0.17 * S);
    animGroup.add(portalBlock, portalRecess, portalDoor, doorSeam);

    const handleGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.01 * S], [0.055 * S, 0.04 * S], [0, 0.05 * S]], 10);
    for (const sgn of [-1, 1]) {
        const hMesh = makeMesh(`door_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
        hMesh.position.set(sgn * 0.18 * S, L.wallBaseY + 0.82 * S, L.hallD * 0.5 + 0.20 * S);
        hMesh.rotation.x = Math.PI * 0.5;
        animGroup.add(hMesh);
    }
    handleGeo.dispose();

    const archPts = [
        [-0.86 * S, 0], [-0.86 * S, 0.42 * S], [-0.45 * S, 0.78 * S], [0, 0.96 * S],
        [0.45 * S, 0.78 * S], [0.86 * S, 0.42 * S], [0.86 * S, 0]
    ];
    const portalCrown = makeMesh('portal_pointed_crown', makeBeveledExtrude(archPts, 0.22 * S, 0.03 * S, { cornerRadius: 0.03 * S }), matDome);
    portalCrown.position.set(0, L.wallBaseY + L.hallH + 0.10 * S, L.hallD * 0.5 + 0.08 * S);
    animGroup.add(portalCrown);

    const motifMat = makeCanvasDecal('mat_mosque_medallion', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.dome, primaryColor: pal.trim, accentColor: pal.plaster });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('portal_medallion_decal', portalBlock, motifMat, [0.58 * S, 0.58 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.92 * S], surfaceOffset: 0.010 * S, parent: animGroup
    });

    const mihrabBody = markNamedPart(makeMesh('rear_mihrab_niche', makeRoundedBox(1.42 * S, 1.92 * S, 0.54 * S, 0.08 * S, 2, 2.45, 0.95), matStone));
    mihrabBody.position.set(0, L.wallBaseY + 0.96 * S, -(L.hallD * 0.5 + 0.16 * S));
    const mihrabDome = makeMesh('rear_mihrab_cap', makeLatheProfile([
        [0, 0], [0.64 * S, 0], [0.60 * S, 0.22 * S], [0.42 * S, 0.44 * S], [0.16 * S, 0.56 * S], [0, 0.60 * S]
    ], 16), matDome);
    mihrabDome.position.set(0, L.wallBaseY + 1.88 * S, -(L.hallD * 0.5 + 0.14 * S));
    animGroup.add(mihrabBody, mihrabDome);

    const winFrameGeo = makeRecessedPanel(0.76 * S, 1.06 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlowGeo = makeRoundedBox(0.56 * S, 0.84 * S, 0.04 * S, 0.01 * S, 1, 2.5);
    const winSillGeo = makeRoundedBox(0.88 * S, 0.09 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    const winY = L.wallBaseY + 1.38 * S;
    const taperAtWin = 1 - 0.07 * ((winY - L.wallBaseY) / L.hallH);
    const wallSlope = Math.atan2(L.hallW * 0.5 * 0.07, L.hallH);

    for (const [wi, wx, wz, ry] of [
        [1, L.hallW * 0.5 * taperAtWin + 0.02 * S, 0.72 * S, Math.PI * 0.5],
        [2, L.hallW * 0.5 * taperAtWin + 0.02 * S, -0.72 * S, Math.PI * 0.5],
        [3, -(L.hallW * 0.5 * taperAtWin + 0.02 * S), 0.72 * S, -Math.PI * 0.5],
        [4, -(L.hallW * 0.5 * taperAtWin + 0.02 * S), -0.72 * S, -Math.PI * 0.5],
        [5, 1.18 * S, -(L.hallD * 0.5 * taperAtWin + 0.02 * S), Math.PI],
        [6, -1.18 * S, -(L.hallD * 0.5 * taperAtWin + 0.02 * S), Math.PI]
    ]) {
        const wf = makeMesh(`hall_win_frame_${wi}`, winFrameGeo, matStone);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-wallSlope);
        const wg = makeMesh(`hall_win_glow_${wi}`, winGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.018 * S, winY, wz + Math.cos(ry) * 0.018 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(-wallSlope);
        const ws = makeMesh(`hall_win_sill_${wi}`, winSillGeo, matStone);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.53 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlowGeo.dispose();
    winSillGeo.dispose();

    const awningY = L.wallBaseY + 1.88 * S;
    const awningX = L.hallW * 0.5 + 0.30 * S;
    const sideAwning = markNamedPart(makeMesh('courtyard_side_awning', makeRoundedBox(0.68 * S, 0.09 * S, 1.56 * S, 0.03 * S, 2, 2.4), matCloth));
    sideAwning.position.set(awningX, awningY, 0.72 * S);
    sideAwning.rotation.z = -0.32;
    animGroup.add(sideAwning);
    for (const dz of [-0.62 * S, 0.62 * S]) {
        makeStrutBetween(`awning_brace_${dz > 0 ? 'f' : 'b'}`, [L.hallW * 0.48, awningY - 0.46 * S, 0.72 * S + dz], [awningX + 0.24 * S, awningY - 0.08 * S, 0.72 * S + dz], 0.035 * S, matWood, { parent: animGroup, embed: 0.03 * S });
    }

    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.15 });
    for (const [bi, bx, bz] of [
        [1, 1.72 * S, L.hallD * 0.5 + 0.22 * S],
        [2, -1.72 * S, L.hallD * 0.5 + 0.22 * S]
    ]) {
        const bush = makeMesh(`courtyard_bush_${bi}`, bushGeo, matFoliage);
        bush.position.set(bx, L.plinthTopY + 0.16 * S, bz);
        animGroup.add(bush);
    }
    bushGeo.dispose();

    let minaretShaft = null;
    if (L.hasMinaretAndLanterns) {
        const mX = -(L.hallW * 0.44);
        const mZ = -(L.hallD * 0.44);
        const mBaseH = 1.45 * S;
        const mShaftH = L.minaretH - mBaseH - 1.15 * S;

        const mBase = makeMesh('minaret_plinth_base', makeRoundedBox(1.06 * S, mBaseH, 1.06 * S, 0.05 * S, 2, 2.5, 0.94), matStone);
        mBase.position.set(mX, L.wallBaseY + mBaseH * 0.5, mZ);
        animGroup.add(mBase);

        const mShaftY = L.wallBaseY + mBaseH - 0.04 * S;
        minaretShaft = markNamedPart(makeMesh('minaret_tower_shaft', makeLatheProfile([
            [0, 0], [L.rMinaret * 1.08, 0], [L.rMinaret * 1.02, mShaftH * 0.15],
            [L.rMinaret * 0.90, mShaftH * 0.92], [L.rMinaret * 0.96, mShaftH], [0, mShaftH]
        ], 16), matPlaster));
        minaretShaft.position.set(mX, mShaftY, mZ);
        animGroup.add(minaretShaft);

        const balcY = mShaftY + mShaftH - 0.04 * S;
        const mBalcony = markNamedPart(makeMesh('minaret_balcony_deck', makeLatheProfile([
            [0, 0], [L.rMinaret * 0.95, 0], [L.rMinaret * 1.38, 0.18 * S],
            [L.rMinaret * 1.42, 0.34 * S], [L.rMinaret * 1.32, 0.34 * S], [0, 0.34 * S]
        ], 16), matStone));
        mBalcony.position.set(mX, balcY, mZ);

        const mUpperDrum = makeMesh('minaret_upper_lantern', makeLatheProfile([
            [0, 0], [L.rMinaret * 0.72, 0], [L.rMinaret * 0.68, 0.46 * S], [0, 0.46 * S]
        ], 14), matGlow, false);
        mUpperDrum.position.set(mX, balcY + 0.30 * S, mZ);

        const mCapDome = markNamedPart(makeMesh('minaret_cap_dome', makeLatheProfile([
            [0, 0], [L.rMinaret * 0.78, 0], [L.rMinaret * 0.84, 0.16 * S],
            [L.rMinaret * 0.62, 0.44 * S], [L.rMinaret * 0.24, 0.66 * S], [0, 0.78 * S]
        ], 16), matDome));
        mCapDome.position.set(mX, balcY + 0.72 * S, mZ);

        const mFinial = makeMesh('minaret_finial_spire', makeLatheProfile([
            [0, 0], [0.06 * S, 0.02 * S], [0.08 * S, 0.12 * S], [0.03 * S, 0.24 * S], [0.015 * S, 0.42 * S], [0, 0.45 * S]
        ], 10), matBrass);
        mFinial.position.set(mX, balcY + 1.46 * S, mZ);
        animGroup.add(mBalcony, mUpperDrum, mCapDome, mFinial);

        const lanternPostGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.12 * S], [0.07 * S, 0.22 * S], [0.06 * S, 0.82 * S], [0.12 * S, 0.88 * S], [0, 0.88 * S]
        ], 12);
        const lanternGlowGeo = makeLatheProfile([
            [0, 0], [0.09 * S, 0], [0.11 * S, 0.12 * S], [0.09 * S, 0.24 * S], [0, 0.24 * S]
        ], 10);
        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.10 * S, 0.09 * S], [0.02 * S, 0.18 * S], [0, 0.20 * S]
        ], 10);

        const maxLX = L.plinthUpperW * 0.5 - 0.24 * S;
        const maxLZ = L.plinthUpperD * 0.5 - 0.24 * S;
        for (const sgn of [-1, 1]) {
            const lx = Math.max(-maxLX, Math.min(maxLX, sgn * 1.18 * S));
            const lz = Math.min(maxLZ, L.hallD * 0.5 + 0.24 * S);
            const tag = sgn > 0 ? 'l' : 'r';
            const lPost = makeMesh(`courtyard_lantern_post_${tag}`, lanternPostGeo, matBrass);
            lPost.position.set(lx, L.plinthTopY - 0.02 * S, lz);
            const lGlow = makeMesh(`courtyard_lantern_glow_${tag}`, lanternGlowGeo, matGlow, false);
            lGlow.position.set(lx, L.plinthTopY + 0.84 * S, lz);
            const lCap = makeMesh(`courtyard_lantern_cap_${tag}`, lanternCapGeo, matBrass);
            lCap.position.set(lx, L.plinthTopY + 1.07 * S, lz);
            animGroup.add(lPost, lGlow, lCap);
        }
        lanternPostGeo.dispose();
        lanternGlowGeo.dispose();
        lanternCapGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.hallD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.finialTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(hallBody, { name: 'col_mosque_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(heroDome, { name: 'col_mosque_dome', type: 'sphere', parentNode: animGroup, layer: 'architecture' });
    if (minaretShaft) {
        addAutoCollider(minaretShaft, { name: 'col_mosque_minaret', type: 'capsule', parentNode: animGroup, layer: 'architecture' });
    }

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