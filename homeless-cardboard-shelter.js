// Asset: homeless_cardboard_shelter | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Blueprint: Makeshift corrugated cardboard shelter on a sidewalk plinth & wooden pallet with taped seams, recessed crawl-in entry, shipping decals, and optional poly tarp + camp lantern gear.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'homeless_cardboard_shelter',
    name: 'Homeless Cardboard Shelter',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['shelter', 'cardboard', 'makeshift', 'urban', 'post_apocalyptic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'kraft_blue_tarp', options: ['kraft_blue_tarp', 'weathered_olive', 'alley_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shelterWidth: { type: 'number', group: 'proportion', default: 2.3, min: 1.9, max: 2.8, step: 0.15 },
        hasTarpAndCampGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blue Tarp Shelter', values: { colorway: 'kraft_blue_tarp', accentColor: '', shelterWidth: 2.3, hasTarpAndCampGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Box Hut', values: { colorway: 'kraft_blue_tarp', accentColor: '', shelterWidth: 1.9, hasTarpAndCampGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Wide Olive Camp', values: { colorway: 'weathered_olive', accentColor: '', shelterWidth: 2.8, hasTarpAndCampGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Night', values: { colorway: 'alley_orange', accentColor: '#FF9E2C', shelterWidth: 2.45, hasTarpAndCampGear: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Cardboard Den', values: { colorway: 'weathered_olive', accentColor: '#FF9E2C', shelterWidth: 2.6, hasTarpAndCampGear: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['corrugated_scrap_barricade', 'street_burn_barrel', 'milk_crate_supply_stack', 'alley_trash_dumpster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['kraft_blue_tarp', 'weathered_olive', 'alley_orange'], 'kraft_blue_tarp');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shelterWidth = clamp(options.shelterWidth, 1.9, 2.8, 2.3);
    const hasTarpAndCampGear = options.hasTarpAndCampGear !== undefined ? Boolean(options.hasTarpAndCampGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, shelterWidth, hasTarpAndCampGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        kraft_blue_tarp: { cardboard: '#B88B58', cardboardDark: '#8E663B', tarp: '#2B6CB0', crate: '#316B9E', blanket: '#C94A4A', wood: '#8B623B', concrete: '#7D848D', glow: '#FF9E2C' },
        weathered_olive: { cardboard: '#AC8355', cardboardDark: '#7F5C36', tarp: '#4A6B46', crate: '#465A42', blanket: '#B86E3C', wood: '#7C5835', concrete: '#757B82', glow: '#FFAE38' },
        alley_orange: { cardboard: '#BF905B', cardboardDark: '#946A3E', tarp: '#C9642B', crate: '#45515E', blanket: '#3B6E8C', wood: '#865E38', concrete: '#767D86', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.kraft_blue_tarp;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.16 * S;
    const palletBaseY = plinthH - 0.015 * S;
    const runnerH = 0.08 * S;
    const slatH = 0.036 * S;
    const palletTopY = palletBaseY + runnerH + slatH - 0.01 * S;
    const wallBaseY = palletTopY - 0.02 * S;
    const wallH = 1.38 * S;
    const roofBaseY = wallBaseY + wallH - 0.05 * S;

    const L = strictLayout({
        S,
        hasTarpAndCampGear,
        plinthW: (shelterWidth + 1.05) * S,
        plinthH,
        plinthD: 2.82 * S,
        palletW: (shelterWidth + 0.16) * S,
        palletD: 1.98 * S,
        palletBaseY,
        runnerH,
        slatH,
        palletTopY,
        wallW: shelterWidth * S,
        wallH,
        wallD: 1.78 * S,
        wallBaseY,
        wallTaper: 0.94,
        roofW: (shelterWidth + 0.56) * S,
        roofD: 2.30 * S,
        pitchH: 0.74 * S,
        roofThick: 0.08 * S,
        roofSag: 0.045 * S,
        roofBaseY,
        entryX: -0.18 * S,
        entryW: 0.92 * S,
        entryH: 1.04 * S
    });

    const matConcrete = makeMat('mat_shelter_concrete', 'stone_mineral', { color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matCardboard = makeMat('mat_shelter_cardboard', 'primary_surface', { color: pal.cardboard, roughness: 0.86, metalness: 0.01, microKind: 'cork' });
    const matCardboardDark = makeMat('mat_shelter_cardboard_dark', 'secondary_trim', { color: pal.cardboardDark, roughness: 0.84, metalness: 0.02, microKind: 'cork' });
    const matWood = makeMat('mat_shelter_pallet_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matBlanket = makeMat('mat_shelter_blanket', 'cloth_accent', { color: pal.blanket, roughness: 0.82, metalness: 0.01, microKind: 'cloth_fold' });
    const matTarp = makeMat('mat_shelter_tarp', 'cloth_accent', { color: pal.tarp, roughness: 0.34, metalness: 0.06, microKind: 'cloth_fold' });
    const matCrate = makeMat('mat_shelter_crate', 'secondary_trim', { color: pal.crate, roughness: 0.44, metalness: 0.04 });
    const matTape = makeMat('mat_shelter_duct_tape', 'secondary_trim', { color: '#9BA4AE', roughness: 0.36, metalness: 0.16 });
    const matMetal = makeMat('mat_shelter_metal', 'metal_hardware', { color: '#3E4650', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86 });
    const matTwine = makeMat('mat_shelter_twine', 'secondary_trim', { color: '#C7A977', roughness: 0.80, metalness: 0.02 });
    const matGlow = makeMat('mat_shelter_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.kraft_blue_tarp;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelter_cardboard) matByName.mat_shelter_cardboard.color.set(p.cardboard);
        if (matByName.mat_shelter_cardboard_dark) matByName.mat_shelter_cardboard_dark.color.set(p.cardboardDark);
        if (matByName.mat_shelter_tarp) matByName.mat_shelter_tarp.color.set(p.tarp);
        if (matByName.mat_shelter_crate) matByName.mat_shelter_crate.color.set(p.crate);
        if (matByName.mat_shelter_blanket) matByName.mat_shelter_blanket.color.set(p.blanket);
        if (matByName.mat_shelter_pallet_wood) matByName.mat_shelter_pallet_wood.color.set(p.wood);
        if (matByName.mat_shelter_concrete) matByName.mat_shelter_concrete.color.set(p.concrete);
        if (matByName.mat_shelter_lantern_glow) {
            matByName.mat_shelter_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_shelter_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_shelter_lantern_glow, g, 1.45);
        }
    });

    const plinth = markNamedPart(makeMesh('shelter_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const curbStrip = makeMesh('plinth_curb_strip', makeRoundedBox(L.plinthW - 0.10 * S, 0.04 * S, 0.14 * S, 0.015 * S, 1, 2.5), matConcrete);
    curbStrip.position.set(0, L.plinthH + 0.008 * S, L.plinthD * 0.5 - 0.10 * S);
    animGroup.add(curbStrip);

    const runnerGeo = makeRoundedBox(0.11 * S, L.runnerH, L.palletD - 0.06 * S, 0.015 * S, 1, 2.5);
    for (const [ri, rx] of [-L.palletW * 0.42, 0, L.palletW * 0.42].entries()) {
        const runner = makeMesh(`pallet_runner_${ri + 1}`, runnerGeo, matWood);
        runner.position.set(rx, L.palletBaseY + L.runnerH * 0.5, 0);
        animGroup.add(runner);
    }
    runnerGeo.dispose();

    const slatGeo = makeRoundedBox(L.palletW, L.slatH, 0.22 * S, 0.012 * S, 1, 2.5);
    for (let si = 0; si < 6; si++) {
        const sz = -L.palletD * 0.42 + (si / 5) * (L.palletD * 0.84);
        const slat = makeMesh(`pallet_slat_${si + 1}`, slatGeo, matWood);
        slat.position.set(0, L.palletBaseY + L.runnerH + L.slatH * 0.5 - 0.01 * S, sz);
        slat.rotation.y = (rand() - 0.5) * 0.02;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const mainBox = markNamedPart(makeMesh('shelter_main_box', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.05 * S, 2, 2.4, L.wallTaper), matCardboard));
    mainBox.position.set(0, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(mainBox);

    const patchL = makeMesh('cardboard_patch_l', makeRoundedBox(0.055 * S, L.wallH * 0.76, L.wallD * 0.72, 0.015 * S, 1, 2.45), matCardboardDark);
    patchL.position.set(L.wallW * 0.488, L.wallBaseY + L.wallH * 0.46, -0.06 * S);
    patchL.rotation.set(0.02, 0, 0.032);
    const patchR = makeMesh('cardboard_patch_r', makeRoundedBox(0.055 * S, L.wallH * 0.80, L.wallD * 0.76, 0.015 * S, 1, 2.45), matCardboardDark);
    patchR.position.set(-L.wallW * 0.488, L.wallBaseY + L.wallH * 0.48, 0.04 * S);
    patchR.rotation.set(-0.025, 0, -0.032);
    const patchBack = makeMesh('cardboard_patch_back', makeRoundedBox(L.wallW * 0.78, L.wallH * 0.80, 0.055 * S, 0.015 * S, 1, 2.45), matCardboardDark);
    patchBack.position.set(0.06 * S, L.wallBaseY + L.wallH * 0.48, -L.wallD * 0.488);
    patchBack.rotation.set(-0.032, 0, 0.018);
    animGroup.add(patchL, patchR, patchBack);

    const roofMesh = markNamedPart(makeMesh('shelter_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matCardboard));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeCap = makeMesh('shelter_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.08 * S, 0.09 * S, 0.16 * S, 0.025 * S, 2, 2.45)), matCardboardDark);
    ridgeCap.position.set(0, L.roofBaseY + L.pitchH + 0.02 * S, 0);
    animGroup.add(ridgeCap);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.10 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
        const gable = makeMesh(`shelter_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matCardboard);
        gable.position.set(sgn * (L.wallW * 0.44), L.roofBaseY, 0);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const entryFrame = markNamedPart(makeMesh('shelter_entry_frame', makeRecessedPanel(L.entryW, L.entryH, 0.24 * S, 0.09 * S, 0.18 * S, 0.018 * S), matCardboardDark));
    entryFrame.position.set(L.entryX, L.wallBaseY + L.entryH * 0.5, L.wallD * 0.5 + 0.04 * S);
    animGroup.add(entryFrame);

    const flapGeo = makeRoundedBox(0.32 * S, L.entryH * 0.92, 0.048 * S, 0.014 * S, 2, 2.45);
    const flapL = makeMesh('entry_flap_l', flapGeo, matCardboard);
    flapL.position.set(L.entryX + L.entryW * 0.5 + 0.11 * S, L.wallBaseY + L.entryH * 0.48, L.wallD * 0.5 + 0.19 * S);
    flapL.rotation.set(0, 0.68, -0.03);
    const flapR = makeMesh('entry_flap_r', flapGeo, matCardboard);
    flapR.position.set(L.entryX - L.entryW * 0.5 - 0.11 * S, L.wallBaseY + L.entryH * 0.48, L.wallD * 0.5 + 0.19 * S);
    flapR.rotation.set(0, -0.74, 0.03);
    flapGeo.dispose();
    animGroup.add(flapL, flapR);

    const rRoll = 0.12 * S;
    const bedrollGeo = makeLatheProfile([[0, -0.28 * S], [rRoll, -0.26 * S], [rRoll * 1.04, 0], [rRoll, 0.26 * S], [0, 0.28 * S]], 12);
    bedrollGeo.rotateZ(Math.PI * 0.5);
    const bedroll = makeMesh('interior_bedroll', bedrollGeo, matBlanket);
    bedroll.position.set(L.entryX + 0.04 * S, L.wallBaseY + rRoll, L.wallD * 0.5 + 0.04 * S);
    const pillow = makeMesh('interior_pillow', makeRoundedBox(0.32 * S, 0.11 * S, 0.20 * S, 0.045 * S, 2, 2.3), matBlanket);
    pillow.position.set(L.entryX - 0.14 * S, L.wallBaseY + 0.06 * S, L.wallD * 0.5 + 0.06 * S);
    pillow.rotation.y = 0.22;
    animGroup.add(bedroll, pillow);

    const entryAwning = markNamedPart(makeMesh('entry_awning', makeRoundedBox(L.entryW + 0.36 * S, 0.065 * S, 0.54 * S, 0.02 * S, 2, 2.4), matCardboard));
    entryAwning.position.set(L.entryX, L.wallBaseY + L.entryH + 0.11 * S, L.wallD * 0.5 + 0.25 * S);
    entryAwning.rotation.x = 0.22;
    animGroup.add(entryAwning);

    for (const sgn of [-1, 1]) {
        const px = L.entryX + sgn * (L.entryW * 0.5 + 0.06 * S);
        makeStrutBetween(
            `awning_strut_${sgn > 0 ? 'l' : 'r'}`,
            [px, L.plinthH, L.wallD * 0.5 + 0.40 * S],
            [px, L.wallBaseY + L.entryH + 0.06 * S, L.wallD * 0.5 + 0.42 * S],
            0.028 * S, matWood, { parent: animGroup, embed: 0.025 * S }
        );
    }

    const winY = L.wallBaseY + L.wallH * 0.62;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const sideWinFrame = makeMesh('side_win_frame', makeRecessedPanel(0.46 * S, 0.38 * S, 0.12 * S, 0.055 * S, 0.07 * S, 0.012 * S), matCardboardDark);
    sideWinFrame.position.set(L.wallW * 0.5 * taperAtWin + 0.03 * S, winY, 0.16 * S);
    sideWinFrame.rotation.set(0, Math.PI * 0.5, 0);
    sideWinFrame.rotateX(-slopeX);
    const sideWinGlow = makeMesh('side_win_glow', makeRoundedBox(0.32 * S, 0.24 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    sideWinGlow.position.set(L.wallW * 0.5 * taperAtWin + 0.04 * S, winY, 0.16 * S);
    sideWinGlow.rotation.set(0, Math.PI * 0.5, 0);
    sideWinGlow.rotateX(-slopeX);

    const backWinFrame = makeMesh('back_win_frame', makeRecessedPanel(0.42 * S, 0.34 * S, 0.12 * S, 0.05 * S, 0.065 * S, 0.012 * S), matCardboardDark);
    backWinFrame.position.set(-0.22 * S, winY, -(L.wallD * 0.5 * taperAtWin + 0.03 * S));
    backWinFrame.rotation.set(0, Math.PI, 0);
    backWinFrame.rotateX(-slopeZ);
    const backWinGlow = makeMesh('back_win_glow', makeRoundedBox(0.28 * S, 0.20 * S, 0.03 * S, 0.008 * S, 1, 2.5), matGlow, false);
    backWinGlow.position.set(-0.22 * S, winY, -(L.wallD * 0.5 * taperAtWin + 0.04 * S));
    backWinGlow.rotation.set(0, Math.PI, 0);
    backWinGlow.rotateX(-slopeZ);
    animGroup.add(sideWinFrame, sideWinGlow, backWinFrame, backWinGlow);

    const tapeStripGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.36 * S, 0.006 * S, 1, 2.5);
    for (const [ti, tx] of [-L.roofW * 0.28, 0.05 * S, L.roofW * 0.28].entries()) {
        const tape = makeMesh(`duct_tape_ridge_${ti + 1}`, tapeStripGeo, matTape);
        tape.position.set(tx, L.roofBaseY + L.pitchH + 0.072 * S, 0);
        tape.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(tape);
    }
    tapeStripGeo.dispose();

    const cornerTapeGeo = makeRoundedBox(0.22 * S, 0.075 * S, 0.026 * S, 0.006 * S, 1, 2.5);
    for (const [ci, cx, cy, cz, ry, rz] of [
        [1, L.entryX + L.entryW * 0.5 + 0.02 * S, L.wallBaseY + L.entryH + 0.02 * S, L.wallD * 0.5 + 0.155 * S, 0, -0.35],
        [2, L.entryX - L.entryW * 0.5 - 0.02 * S, L.wallBaseY + L.entryH + 0.02 * S, L.wallD * 0.5 + 0.155 * S, 0, 0.35],
        [3, 0.06 * S, L.wallBaseY + L.wallH * 0.86, -(L.wallD * 0.5 + 0.03 * S), Math.PI, 0.12]
    ]) {
        const ct = makeMesh(`duct_tape_seam_${ci}`, cornerTapeGeo, matTape);
        ct.position.set(cx, cy, cz);
        ct.rotation.set(0, ry, rz);
        animGroup.add(ct);
    }
    cornerTapeGeo.dispose();

    const shippingDecalMat = makeCanvasDecal('mat_shipping_label', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8DFC8';
        ctx2d.fillRect(28, 36, w - 56, h - 72);
        ctx2d.strokeStyle = '#2B241E';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(40, 48, w - 80, h - 96);
        ctx2d.fillStyle = '#B8332A';
        ctx2d.fillRect(54, 64, w - 108, 76);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 52px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FRAGILE', w * 0.5, 120, w - 130);
        ctx2d.fillStyle = '#2B241E';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('THIS SIDE UP', w * 0.5, 198, w - 120);
        for (const ax of [w * 0.32, w * 0.68]) {
            ctx2d.beginPath();
            ctx2d.moveTo(ax, 232);
            ctx2d.lineTo(ax - 28, 272);
            ctx2d.lineTo(ax + 28, 272);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillRect(ax - 10, 270, 20, 48);
        }
        ctx2d.fillRect(72, 336, w - 144, 12);
        for (let bx = 76; bx < w - 82; bx += 18) {
            ctx2d.fillRect(bx, 364, (bx % 36 === 0) ? 10 : 5, 74);
        }
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.02 });

    mountSurfaceDecal('decal_shipping_front', mainBox, shippingDecalMat, [0.46 * S, 0.46 * S], {
        face: '+z', offsetUV: [L.wallW * 0.28, 0.08 * S], surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('decal_shipping_side', patchR, shippingDecalMat, [0.44 * S, 0.44 * S], {
        face: '-x', offsetUV: [0, 0.05 * S], surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    const headerDecalMat = makeCanvasDecal('mat_entry_sign', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#8F673D';
        ctx2d.fillRect(16, 16, w - 32, h - 32);
        ctx2d.strokeStyle = '#33261A';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(24, 24, w - 48, h - 48);
        ctx2d.fillStyle = '#241B13';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('KEEP DRY', w * 0.5, 138, w - 80);
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('BOX #04', w * 0.5, 204, w - 80);
    }, { width: 512, height: 256, roughness: 0.76, metalness: 0.02 });

    mountSurfaceDecal('decal_entry_header', entryAwning, headerDecalMat, [0.68 * S, 0.30 * S], {
        face: '+y', offsetUV: [0, 0], surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    if (L.hasTarpAndCampGear) {
        const tarpW = L.roofW * 0.66;
        const tarpD = L.roofD * 1.05;
        const tarpX = L.roofW * 0.17;
        const tarpY = L.roofBaseY + 0.058 * S;
        const tarpMesh = markNamedPart(makeMesh('roof_tarp_drape', makeFlaredRoof(tarpW, L.pitchH + 0.03 * S, tarpD, 0.042 * S, L.roofSag, { ridgeAxis: 'x' }), matTarp));
        tarpMesh.position.set(tarpX, tarpY, 0);
        animGroup.add(tarpMesh);

        const brickGeo = makeRoundedBox(0.24 * S, 0.11 * S, 0.14 * S, 0.02 * S, 1, 2.5);
        for (const [bi, bx, bz] of [
            [1, tarpX + tarpW * 0.22, tarpD * 0.36],
            [2, tarpX - tarpW * 0.18, -tarpD * 0.36]
        ]) {
            const by = tarpY + evalFlaredRoofY(bx - tarpX, bz, tarpW, L.pitchH + 0.03 * S, tarpD, L.roofSag, 'x') + 0.04 * S;
            const brick = makeMesh(`tarp_brick_${bi}`, brickGeo, matConcrete);
            brick.position.set(bx, by, bz);
            brick.rotation.set(bz > 0 ? 0.52 : -0.52, (rand() - 0.5) * 0.3, 0);
            animGroup.add(brick);
        }
        brickGeo.dispose();

        for (const [ci, cx, cz, ax, az] of [
            [1, tarpX + tarpW * 0.44, tarpD * 0.46, Math.min(L.palletW * 0.48, L.plinthW * 0.46), L.palletD * 0.46],
            [2, tarpX + tarpW * 0.44, -tarpD * 0.46, Math.min(L.palletW * 0.48, L.plinthW * 0.46), -L.palletD * 0.46],
            [3, tarpX - tarpW * 0.44, -tarpD * 0.46, -L.palletW * 0.18, -L.palletD * 0.46]
        ]) {
            const cy = tarpY + evalFlaredRoofY(cx - tarpX, cz, tarpW, L.pitchH + 0.03 * S, tarpD, L.roofSag, 'x');
            makeStrutBetween(`tarp_cord_${ci}`, [cx, cy, cz], [ax, L.palletTopY, az], 0.012 * S, matTwine, { parent: animGroup, embed: 0.02 * S });
        }

        const crateSize = 0.38 * S;
        const crateX = Math.min(L.wallW * 0.5 + 0.24 * S, L.plinthW * 0.5 - crateSize * 0.5 - 0.06 * S);
        const crateZ = Math.min(L.wallD * 0.5 + 0.16 * S, L.plinthD * 0.5 - crateSize * 0.5 - 0.16 * S);
        const milkCrate = markNamedPart(makeMesh('camp_milk_crate', makeRecessedPanel(crateSize, crateSize * 0.88, crateSize, 0.05 * S, 0.05 * S, 0.014 * S), matCrate));
        milkCrate.position.set(crateX, L.plinthH + crateSize * 0.44 - 0.015 * S, crateZ);
        milkCrate.rotation.y = -0.24;
        animGroup.add(milkCrate);

        const crateTopY = L.plinthH + crateSize * 0.88 - 0.02 * S;
        const rLantern = 0.085 * S;
        const lanternBase = makeMesh('camp_lantern_base', makeLatheProfile([[0, 0], [rLantern, 0], [rLantern * 0.92, 0.06 * S], [0, 0.06 * S]], 12), matMetal);
        lanternBase.position.set(crateX, crateTopY, crateZ);
        const lanternGlass = makeMesh('camp_lantern_glass', makeLatheProfile([[0, 0], [rLantern * 0.78, 0], [rLantern * 0.82, 0.14 * S], [0, 0.14 * S]], 12), matGlow, false);
        lanternGlass.position.set(crateX, crateTopY + 0.055 * S, crateZ);
        const lanternCap = makeMesh('camp_lantern_cap', makeLatheProfile([[0, 0], [rLantern * 1.05, 0], [rLantern * 0.72, 0.055 * S], [0, 0.065 * S]], 12), matMetal);
        lanternCap.position.set(crateX, crateTopY + 0.19 * S, crateZ);
        animGroup.add(lanternBase, lanternGlass, lanternCap);
        makeStrutBetween('camp_lantern_handle', [crateX - rLantern * 0.65, crateTopY + 0.22 * S, crateZ], [crateX + rLantern * 0.65, crateTopY + 0.22 * S, crateZ], 0.011 * S, matMetal, { parent: animGroup, embed: 0.015 * S });

        const spareW = 0.30 * S;
        const spareD = 0.62 * S;
        const spareX = -Math.min(L.wallW * 0.5 + 0.22 * S, L.plinthW * 0.5 - spareW * 0.5 - 0.06 * S);
        const spareZ = -0.22 * S;
        const spareGeo = makeRoundedBox(spareW, 0.055 * S, spareD, 0.012 * S, 1, 2.5);
        for (let ki = 0; ki < 3; ki++) {
            const slab = makeMesh(`spare_cardboard_${ki + 1}`, spareGeo, ki === 1 ? matCardboardDark : matCardboard);
            slab.position.set(spareX, L.plinthH + 0.025 * S + ki * 0.052 * S, spareZ);
            slab.rotation.y = (rand() - 0.5) * 0.12;
            animGroup.add(slab);
        }
        spareGeo.dispose();

        const twineStrap = makeMesh('spare_cardboard_twine', makeRoundedBox(spareW + 0.03 * S, 0.175 * S, 0.03 * S, 0.008 * S, 1, 2.5), matTwine);
        twineStrap.position.set(spareX, L.plinthH + 0.08 * S, spareZ);
        animGroup.add(twineStrap);

        const rMug = 0.052 * S;
        const mugX = L.entryX + L.entryW * 0.42;
        const mugZ = L.palletD * 0.5 - 0.10 * S;
        const mug = makeMesh('camp_enamel_mug', makeLatheProfile([[0, 0], [rMug, 0], [rMug * 1.04, 0.10 * S], [rMug * 0.86, 0.10 * S], [rMug * 0.84, 0.02 * S], [0, 0.02 * S]], 12), matMetal);
        mug.position.set(mugX, L.palletTopY - 0.01 * S, mugZ);
        animGroup.add(mug);
    }

    addSocket('front_entry', animGroup, [L.entryX, L.palletTopY, L.wallD * 0.5 + 0.28 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_shelter_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(plinth, { name: 'col_shelter_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}