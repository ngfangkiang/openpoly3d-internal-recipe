// Asset: hermit_forest_hut | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi woodland hermit cabin on mossy plinth with flared roof, porch, stone chimney & forest props.
export const meta = {
    id: 'hermit_forest_hut',
    name: 'Hermit Forest Hut',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'hut', 'forest', 'hermit', 'cabin', 'nature', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_cedar', options: ['moss_cedar', 'autumn_birch', 'twilight_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.0, min: 3.4, max: 4.6, step: 0.3 },
        hasChimneyAndWoodpile: { type: 'boolean', group: 'structure', default: true },
        hasLanternAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Moss Cedar Hermitage', values: { colorway: 'moss_cedar', accentColor: '', footprintWidth: 4.0, hasChimneyAndWoodpile: true, hasLanternAndMushrooms: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Forest Shelter', values: { colorway: 'moss_cedar', accentColor: '', footprintWidth: 3.4, hasChimneyAndWoodpile: false, hasLanternAndMushrooms: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Autumn Lodge', values: { colorway: 'autumn_birch', accentColor: '', footprintWidth: 4.6, hasChimneyAndWoodpile: true, hasLanternAndMushrooms: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Hollow', values: { colorway: 'twilight_pine', accentColor: '#FF9E2C', footprintWidth: 4.3, hasChimneyAndWoodpile: true, hasLanternAndMushrooms: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mushroom Grove Cabin', values: { colorway: 'autumn_birch', accentColor: '#FF9E2C', footprintWidth: 4.3, hasChimneyAndWoodpile: false, hasLanternAndMushrooms: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forest_campfire_ring', 'woodland_herbalist_workbench', 'mossy_stone_well', 'ancient_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_cedar', 'autumn_birch', 'twilight_pine'], 'moss_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.4, 4.6, 4.0);
    const hasChimneyAndWoodpile = options.hasChimneyAndWoodpile !== undefined ? Boolean(options.hasChimneyAndWoodpile) : true;
    const hasLanternAndMushrooms = options.hasLanternAndMushrooms !== undefined ? Boolean(options.hasLanternAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({
        colorway, accentColor, footprintWidth,
        hasChimneyAndWoodpile, hasLanternAndMushrooms, nightMode, scale: S
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moss_cedar: {
            plaster: '#E8DEC8', timber: '#754C29', timberDark: '#4E311A',
            stone: '#767E86', earth: '#5A4634', roof: '#3B6E47',
            moss: '#5CA64A', mushroom: '#C94A38', glow: '#FF9E2C'
        },
        autumn_birch: {
            plaster: '#F0E6D2', timber: '#8C5B32', timberDark: '#59381E',
            stone: '#7E8285', earth: '#634A32', roof: '#9E4B2E',
            moss: '#B87D32', mushroom: '#D96B27', glow: '#FFB347'
        },
        twilight_pine: {
            plaster: '#D7D5CE', timber: '#543A28', timberDark: '#36251A',
            stone: '#626B78', earth: '#463A32', roof: '#2D524E',
            moss: '#3E7A58', mushroom: '#A64AC9', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moss_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.55) * S,
        plinthH: 0.26 * S,
        plinthD: 4.95 * S,
        turfH: 0.08 * S,
        wallW: footprintWidth * S,
        wallH: 2.38 * S,
        wallD: 3.25 * S,
        wallTaper: clamp(roleProfile.wallTaper, 0.90, 0.94, 0.92),
        roofW: (footprintWidth + 0.95) * S,
        roofD: 4.25 * S,
        pitchH: 2.02 * S,
        roofThick: 0.18 * S,
        roofSag: clamp(roleProfile.roofSag, 0.09, 0.15, 0.12) * S,
        doorX: -0.28 * S,
        doorW: 1.02 * S,
        doorH: 1.62 * S,
        hasChimneyAndWoodpile,
        hasLanternAndMushrooms
    });

    const matEarth = makeMat('mat_hut_earth', 'stone_mineral', { color: pal.earth, roughness: 0.90, metalness: 0.02, aoMode: 'warm' });
    const matMoss = makeMat('mat_hut_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02, aoMode: 'warm' });
    const matStone = makeMat('mat_hut_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matPlaster = makeMat('mat_hut_plaster', 'primary_surface', { color: pal.plaster, roughness: 0.84, metalness: 0.02, aoMode: 'warm' });
    const matTimber = makeMat('mat_hut_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03, microKind: 'bark', weathering: 'subtle' });
    const matTimberDark = makeMat('mat_hut_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.76, metalness: 0.03 });
    const matRoof = makeMat('mat_hut_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles', weathering: 'subtle' });
    const matIron = makeMat('mat_hut_iron', 'metal_hardware', { color: '#383F48', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matMushroom = makeMat('mat_hut_mushroom', 'cloth_accent', { color: pal.mushroom, roughness: 0.44, metalness: 0.04 });
    const matStem = makeMat('mat_hut_stem', 'organic_skin', { color: '#F2E5CF', roughness: 0.66, metalness: 0.02 });
    const matGlow = makeMat('mat_hut_window_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hut_earth) matByName.mat_hut_earth.color.set(p.earth);
        if (matByName.mat_hut_moss) matByName.mat_hut_moss.color.set(p.moss);
        if (matByName.mat_hut_stone) matByName.mat_hut_stone.color.set(p.stone);
        if (matByName.mat_hut_plaster) matByName.mat_hut_plaster.color.set(p.plaster);
        if (matByName.mat_hut_timber) matByName.mat_hut_timber.color.set(p.timber);
        if (matByName.mat_hut_timber_dark) matByName.mat_hut_timber_dark.color.set(p.timberDark);
        if (matByName.mat_hut_roof) matByName.mat_hut_roof.color.set(p.roof);
        if (matByName.mat_hut_mushroom) matByName.mat_hut_mushroom.color.set(p.mushroom);
        if (matByName.mat_hut_window_glow) {
            matByName.mat_hut_window_glow.color.set(g);
            setDayEmissive(matByName.mat_hut_window_glow, g, 0.22);
            setNightEmissive(matByName.mat_hut_window_glow, g, 1.50);
        }
    });

    // 1. Woodland plinth & turf
    const plinth = markNamedPart(makeMesh('hut_earth_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35, 0.96), matEarth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfY = L.plinthH + L.turfH * 0.5 - 0.015 * S;
    const turf = markNamedPart(makeMesh('hut_moss_turf', makeRoundedBox(L.plinthW - 0.12 * S, L.turfH, L.plinthD - 0.12 * S, 0.035 * S, 2, 2.4), matMoss));
    turf.position.set(0, turfY, 0);
    animGroup.add(turf);

    const groundY = L.plinthH + L.turfH - 0.015 * S;

    // 2. Foundation & tapered cabin walls
    const wallBaseY = groundY - 0.02 * S;
    const stoneBase = markNamedPart(makeMesh('hut_stone_foundation', makeRoundedBox(L.wallW + 0.14 * S, 0.54 * S, L.wallD + 0.14 * S, 0.06 * S, 2, 2.45, 0.96), matStone));
    stoneBase.position.set(0, wallBaseY + 0.27 * S, 0);
    animGroup.add(stoneBase);

    const wallMesh = markNamedPart(makeMesh('hut_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const taperAt = (y) => 1 - (1 - L.wallTaper) * clamp((y - wallBaseY) / L.wallH, 0, 1, 0.5);

    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.wallH + 0.06 * S, 0.24 * S, 0.04 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`timber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
            p.position.set(sx * (L.wallW * 0.475), wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.475));
            p.rotation.z = sx * 0.03;
            p.rotation.x = -sz * 0.03;
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    const midBandY = wallBaseY + 1.12 * S;
    const tMid = taperAt(midBandY);
    const beamFBGeo = makeRoundedBox(L.wallW * tMid + 0.08 * S, 0.14 * S, 0.12 * S, 0.025 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const b = makeMesh(`timber_beam_${sz > 0 ? 'f' : 'b'}`, beamFBGeo, matTimberDark);
        b.position.set(0, midBandY, sz * (L.wallD * 0.5 * tMid + 0.02 * S));
        animGroup.add(b);
    }
    beamFBGeo.dispose();

    const beamLRGeo = makeRoundedBox(0.12 * S, 0.14 * S, L.wallD * tMid + 0.08 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const b = makeMesh(`timber_beam_${sx > 0 ? 'l' : 'r'}`, beamLRGeo, matTimberDark);
        b.position.set(sx * (L.wallW * 0.5 * tMid + 0.02 * S), midBandY, 0);
        animGroup.add(b);
    }
    beamLRGeo.dispose();

    // 3. Flared roof, ridge beam, gables & roof moss cushions
    const roofBaseY = wallBaseY + L.wallH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh('hut_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = markNamedPart(makeMesh('hut_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.22 * S, 0.24 * S, 0.045 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`hut_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sgn * (L.wallW * 0.44), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const mossSpecs = [
        [1, -L.roofW * 0.26, L.roofD * 0.22, 0.36 * S, 0.46],
        [2, L.roofW * 0.14, L.roofD * 0.30, 0.28 * S, 0.50],
        [3, -L.roofW * 0.16, -L.roofD * 0.24, 0.34 * S, -0.46]
    ];
    for (const [mi, mx, mz, rMoss, tiltX] of mossSpecs) {
        const my = roofBaseY + evalFlaredRoofY(mx, mz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.05 * S;
        const mPatch = makeMesh(`hut_roof_moss_${mi}`, makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.36, scaleZ: 1.05, seed: mi * 17 }), matMoss);
        mPatch.position.set(mx, my, mz);
        mPatch.rotation.x = tiltX;
        animGroup.add(mPatch);
    }

    // 4. Front porch, recessed door, lintel crest & stepping stones
    const porchD = 0.88 * S;
    const porchW = 1.62 * S;
    const porchZ = L.wallD * 0.5 + porchD * 0.5 - 0.04 * S;
    const porchY = wallBaseY + 0.18 * S;
    const porchDeck = markNamedPart(makeMesh('hut_porch_deck', makeRoundedBox(porchW, 0.14 * S, porchD, 0.025 * S, 2, 2.5), matTimber));
    porchDeck.position.set(L.doorX, porchY, porchZ);
    animGroup.add(porchDeck);

    const pierGeo = makeRoundedBox(0.16 * S, 0.24 * S, 0.16 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pier = makeMesh(`hut_porch_pier_${sx > 0 ? 'l' : 'r'}`, pierGeo, matTimberDark);
        pier.position.set(L.doorX + sx * (porchW * 0.42), wallBaseY + 0.08 * S, porchZ + porchD * 0.36);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const doorCenterZ = L.wallD * 0.5 + 0.06 * S;
    const doorFrame = markNamedPart(makeMesh('hut_front_door', makeRecessedPanel(L.doorW, L.doorH, 0.26 * S, 0.11 * S, 0.16 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, porchY + 0.05 * S + L.doorH * 0.5, doorCenterZ);
    animGroup.add(doorFrame);

    const doorBar = makeMesh('hut_door_plank_bar', makeRoundedBox(L.doorW - 0.26 * S, 0.12 * S, 0.05 * S, 0.015 * S, 1, 2.5), matTimberDark);
    doorBar.position.set(L.doorX, porchY + 0.05 * S + L.doorH * 0.48, doorCenterZ + 0.045 * S);
    animGroup.add(doorBar);

    const rRing = 0.065 * S;
    const doorRing = makeMesh('hut_door_ring', makeLatheProfile([[0, -0.02 * S], [rRing, -0.015 * S], [rRing, 0.015 * S], [0, 0.02 * S]], 10), matIron);
    doorRing.rotation.x = Math.PI * 0.5;
    doorRing.position.set(L.doorX + 0.26 * S, porchY + 0.05 * S + L.doorH * 0.48, doorCenterZ + 0.075 * S);
    animGroup.add(doorRing);

    const doorLintel = makeMesh('hut_door_lintel', makeRoundedBox(L.doorW + 0.18 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.5), matTimberDark);
    doorLintel.position.set(L.doorX, porchY + L.doorH + 0.14 * S, doorCenterZ + 0.03 * S);
    animGroup.add(doorLintel);

    const crestMat = makeCanvasDecal('mat_hut_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.timberDark, primaryColor: '#E8C56A', accentColor: pal.moss });
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.16 });
    mountSurfaceDecal('hut_lintel_crest', doorLintel, crestMat, [0.44 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    const porchCanopy = markNamedPart(makeMesh('hut_porch_canopy', makeRoundedBox(porchW + 0.24 * S, 0.14 * S, porchD + 0.18 * S, 0.035 * S, 2, 2.4), matRoof));
    porchCanopy.position.set(L.doorX, porchY + L.doorH + 0.36 * S, porchZ + 0.05 * S);
    porchCanopy.rotation.x = 0.28;
    animGroup.add(porchCanopy);

    for (const sx of [-1, 1]) {
        const bx = L.doorX + sx * (porchW * 0.42);
        makeStrutBetween(
            `porch_brace_${sx > 0 ? 'l' : 'r'}`,
            [bx, porchY + 1.24 * S, L.wallD * 0.5],
            [bx, porchY + L.doorH + 0.24 * S, porchZ + porchD * 0.34],
            0.045 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    const stepZ1 = Math.min(porchZ + porchD * 0.5 + 0.24 * S, L.plinthD * 0.5 - 0.34 * S);
    const stepZ2 = Math.min(stepZ1 + 0.34 * S, L.plinthD * 0.5 - 0.24 * S);
    for (const [si, sx, sz, sw] of [[1, L.doorX + 0.04 * S, stepZ1, 0.68 * S], [2, L.doorX - 0.08 * S, stepZ2, 0.56 * S]]) {
        const st = makeMesh(`hut_step_stone_${si}`, makeRoundedBox(sw, 0.08 * S, 0.30 * S, 0.03 * S, 2, 2.3), matStone);
        st.position.set(sx, groundY + 0.025 * S, sz);
        st.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(st);
    }

    // 5. Cozy recessed glowing windows (front-right, left, rear + gable attic oculus)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.80 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.60 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(0.90 * S, 0.10 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = wallBaseY + 1.42 * S;
    const tWin = taperAt(winY);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const winSpecs = [
        [1, L.wallW * 0.27, L.wallD * 0.5 * tWin + 0.02 * S, 0, -slopeZ],
        [2, -0.15 * S, -(L.wallD * 0.5 * tWin + 0.02 * S), Math.PI, -slopeZ],
        [3, L.wallW * 0.5 * tWin + 0.02 * S, 0.10 * S, Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winSpecs) {
        const wf = makeMesh(`hut_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`hut_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`hut_win_sill_${wi}`, sillGeo, matTimberDark);
        ws.position.set(wx + Math.sin(ry) * 0.05 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose();

    // Right gable round attic window
    const rAttic = 0.28 * S;
    const atticY = roofBaseY + L.pitchH * 0.46;
    const atticX = L.wallW * 0.44 + 0.08 * S;
    const atticFrame = makeMesh('hut_gable_attic_frame', makeLatheProfile([[0, -0.06 * S], [rAttic, -0.06 * S], [rAttic, 0.06 * S], [0, 0.06 * S]], 14), matTimber);
    atticFrame.rotation.z = -Math.PI * 0.5;
    atticFrame.position.set(atticX, atticY, 0);
    const atticGlass = makeMesh('hut_gable_attic_glass', makeLatheProfile([[0, -0.02 * S], [rAttic * 0.76, -0.02 * S], [rAttic * 0.76, 0.02 * S], [0, 0.02 * S]], 14), matGlow, false);
    atticGlass.rotation.z = -Math.PI * 0.5;
    atticGlass.position.set(atticX + 0.055 * S, atticY, 0);
    animGroup.add(atticFrame, atticGlass);

    // 6. Back-3/4 rainwater barrel, shrubs & mossy boulders (always present)
    const rBarrel = 0.28 * S;
    const barrelH = 0.68 * S;
    const barrelX = Math.min(L.wallW * 0.36, L.plinthW * 0.5 - 0.42 * S);
    const barrelZ = -Math.min(L.wallD * 0.5 + 0.34 * S, L.plinthD * 0.5 - 0.40 * S);
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel * 0.86, 0], [rBarrel, barrelH * 0.35],
        [rBarrel, barrelH * 0.65], [rBarrel * 0.88, barrelH], [0, barrelH]
    ], 14);
    const rainBarrel = markNamedPart(makeMesh('hut_rain_barrel', barrelGeo, matTimber));
    rainBarrel.position.set(barrelX, groundY - 0.02 * S, barrelZ);
    animGroup.add(rainBarrel);

    const hoopGeo = makeLatheProfile([[0, -0.025 * S], [rBarrel * 1.03, -0.025 * S], [rBarrel * 1.03, 0.025 * S], [0, 0.025 * S]], 14);
    for (const [hi, hy] of [['bot', barrelH * 0.24], ['top', barrelH * 0.76]]) {
        const hoop = makeMesh(`hut_barrel_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(barrelX, groundY - 0.02 * S + hy, barrelZ);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const shrubSpecs = [
        [1, L.wallW * 0.46, L.wallD * 0.48, 0.34 * S],
        [2, -L.wallW * 0.46, -L.wallD * 0.46, 0.38 * S],
        [3, -L.wallW * 0.34, L.wallD * 0.52 + 0.14 * S, 0.28 * S]
    ];
    for (const [bi, bxRaw, bzRaw, rBush] of shrubSpecs) {
        const bx = clamp(bxRaw, -(L.plinthW * 0.5 - rBush * 1.2), L.plinthW * 0.5 - rBush * 1.2, 0);
        const bz = clamp(bzRaw, -(L.plinthD * 0.5 - rBush * 1.2), L.plinthD * 0.5 - rBush * 1.2, 0);
        const bush = makeMesh(`hut_shrub_${bi}`, makeSmoothBlob(rBush, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.84, scaleZ: 1.12, seed: bi * 31 }), matMoss);
        bush.position.set(bx, groundY + rBush * 0.52, bz);
        animGroup.add(bush);
    }

    for (const [ri, rxRaw, rzRaw, rRock] of [
        [1, L.wallW * 0.52 + 0.18 * S, -L.wallD * 0.18, 0.26 * S],
        [2, -(L.wallW * 0.50 + 0.16 * S), L.wallD * 0.22, 0.22 * S]
    ]) {
        const rx = clamp(rxRaw, -(L.plinthW * 0.5 - rRock * 1.3), L.plinthW * 0.5 - rRock * 1.3, 0);
        const rz = clamp(rzRaw, -(L.plinthD * 0.5 - rRock * 1.3), L.plinthD * 0.5 - rRock * 1.3, 0);
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRock, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.28, scaleY: 0.72, scaleZ: 1.08, seed: ri * 41 })));
        const rock = makeMesh(`hut_boulder_${ri}`, rockGeo, matStone);
        rock.position.set(rx, groundY + rRock * 0.36, rz);
        rock.rotation.y = ri * 1.1;
        animGroup.add(rock);
    }

    // 7. Structure Knob A: Stone chimney & sheltered firewood pile
    if (L.hasChimneyAndWoodpile) {
        const chimX = L.wallW * 0.28;
        const chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.42 * S;
        const chimney = markNamedPart(makeMesh('hut_stone_chimney', makeRoundedBox(0.66 * S, chimH, 0.66 * S, 0.06 * S, 2, 2.45, 0.86), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        const chimCap = makeMesh('hut_chimney_cap', makeRoundedBox(0.82 * S, 0.16 * S, 0.82 * S, 0.04 * S, 2, 2.5), matStone);
        chimCap.position.set(chimX, wallBaseY + chimH + 0.04 * S, chimZ);
        const rFlue = 0.16 * S;
        const chimFlue = makeMesh('hut_chimney_flue', makeLatheProfile([[0, 0], [rFlue, 0], [rFlue * 0.86, 0.24 * S], [rFlue * 1.05, 0.28 * S], [0, 0.28 * S]], 10), matEarth);
        chimFlue.position.set(chimX, wallBaseY + chimH + 0.10 * S, chimZ);
        animGroup.add(chimney, chimCap, chimFlue);

        // Sheltered firewood stack along left wall
        const pileX = -(L.wallW * 0.5 + 0.24 * S);
        const pileZ = -0.10 * S;
        const rLog = 0.078 * S;
        const logLen = 0.56 * S;
        const logGeo = makeLatheProfile([[0, -logLen * 0.5], [rLog, -logLen * 0.5], [rLog, logLen * 0.5], [0, logLen * 0.5]], 8);
        const logSlots = [
            [0, -0.18 * S, rLog], [1, 0, rLog], [2, 0.18 * S, rLog],
            [3, -0.09 * S, rLog * 2.7], [4, 0.09 * S, rLog * 2.7]
        ];
        for (const [li, dz, dy] of logSlots) {
            const logMesh = makeMesh(`hut_firewood_log_${li + 1}`, logGeo, matTimber);
            logMesh.rotation.z = Math.PI * 0.5 + (rand() - 0.5) * 0.05;
            logMesh.rotation.y = (rand() - 0.5) * 0.06;
            logMesh.position.set(pileX, groundY + dy - 0.01 * S, pileZ + dz);
            animGroup.add(logMesh);
        }
        logGeo.dispose();

        const rackRoof = makeMesh('hut_woodpile_lean_to', makeRoundedBox(0.62 * S, 0.07 * S, 0.84 * S, 0.02 * S, 1, 2.5), matTimberDark);
        rackRoof.position.set(pileX - 0.02 * S, groundY + 0.54 * S, pileZ);
        rackRoof.rotation.z = 0.26;
        animGroup.add(rackRoof);
        for (const dz of [-0.34 * S, 0.34 * S]) {
            makeStrutBetween(`woodpile_post_${dz > 0 ? 'f' : 'b'}`, [pileX - 0.24 * S, groundY - 0.02 * S, pileZ + dz], [pileX - 0.24 * S, groundY + 0.48 * S, pileZ + dz], 0.032 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });
        }
    }

    // 8. Structure Knob B: Garden lantern post & forest toadstools
    if (L.hasLanternAndMushrooms) {
        const postX = Math.min(L.wallW * 0.38, L.plinthW * 0.5 - 0.46 * S);
        const postZ = Math.min(L.wallD * 0.5 + 0.62 * S, L.plinthD * 0.5 - 0.42 * S);
        const postH = 1.62 * S;
        const lanternPost = markNamedPart(makeMesh('hut_lantern_post', makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.03 * S, 1, 2.5, 0.86), matTimberDark));
        lanternPost.position.set(postX, groundY + postH * 0.5 - 0.03 * S, postZ);
        animGroup.add(lanternPost);

        const armEndX = postX - 0.34 * S;
        const armY = groundY + postH - 0.10 * S;
        makeStrutBetween('lantern_arm_bar', [postX, armY, postZ], [armEndX, armY, postZ], 0.026 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_chain', [armEndX + 0.04 * S, armY, postZ], [armEndX + 0.04 * S, armY - 0.16 * S, postZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanX = armEndX + 0.04 * S;
        const lanY = armY - 0.28 * S;
        const lanCap = makeMesh('hut_lantern_cap', makeLatheProfile([[0, 0], [0.15 * S, 0], [0.06 * S, 0.10 * S], [0, 0.12 * S]], 8), matIron);
        lanCap.position.set(lanX, lanY + 0.10 * S, postZ);
        const lanCore = makeMesh('hut_lantern_core', makeRoundedBox(0.16 * S, 0.20 * S, 0.16 * S, 0.03 * S, 1, 2.5), matGlow, false);
        lanCore.position.set(lanX, lanY, postZ);
        const lanBase = makeMesh('hut_lantern_base', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.015 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanY - 0.11 * S, postZ);
        animGroup.add(lanCap, lanCore, lanBase);

        const mushBaseX = -Math.min(L.wallW * 0.42, L.plinthW * 0.5 - 0.54 * S);
        const mushBaseZ = Math.min(L.wallD * 0.5 + 0.46 * S, L.plinthD * 0.5 - 0.44 * S);
        const mushSpecs = [
            [1, 0, 0, 0.18 * S, 0.24 * S, 0.06],
            [2, 0.22 * S, 0.10 * S, 0.12 * S, 0.16 * S, -0.09],
            [3, -0.18 * S, 0.14 * S, 0.10 * S, 0.13 * S, 0.08]
        ];
        for (const [mi, dx, dz, rCap, stemH, tilt] of mushSpecs) {
            const rStem = rCap * 0.34;
            const stem = makeMesh(`hut_mushroom_stem_${mi}`, makeLatheProfile([[0, 0], [rStem * 1.2, 0], [rStem * 0.85, stemH], [0, stemH]], 8), matStem);
            stem.position.set(mushBaseX + dx, groundY - 0.02 * S, mushBaseZ + dz);
            stem.rotation.z = tilt;
            const cap = makeMesh(`hut_mushroom_cap_${mi}`, makeLatheProfile([[0, 0], [rCap, 0.01 * S], [rCap * 0.88, rCap * 0.48], [rCap * 0.42, rCap * 0.78], [0, rCap * 0.84]], 10), matMushroom);
            cap.position.set(mushBaseX + dx - Math.sin(tilt) * stemH, groundY - 0.02 * S + Math.cos(tilt) * stemH * 0.94, mushBaseZ + dz);
            cap.rotation.z = tilt;
            animGroup.add(stem, cap);
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [L.doorX, groundY, Math.min(porchZ + porchD * 0.5 + 0.36 * S, L.plinthD * 0.5 - 0.15 * S)], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.18 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill_1', animGroup, [L.wallW * 0.27, winY - 0.37 * S, L.wallD * 0.5 * tWin + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [L.doorX + L.doorW * 0.64, porchY + 1.24 * S, L.wallD * 0.5 * taperAt(porchY + 1.24 * S) + 0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider([plinth, stoneBase, wallMesh], { name: 'col_hut_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofMesh, { name: 'col_hut_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}