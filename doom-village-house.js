// Asset: doom_village_house | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Gothic doom village cottage with steep flared slate roof, battered quoined walls, barred glowing windows, rear lean-to, crooked chimney & hanging omen lantern.

export const meta = {
    id: 'doom_village_house',
    name: 'Doom Village House',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'house', 'doom', 'village', 'gothic', 'haunted', 'dark_fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ashen_slate', options: ['ashen_slate', 'blood_moon', 'blight_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.0, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'steep_gothic', options: ['steep_gothic', 'crooked_spire'] },
        hasChimneyAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ashen Doom Cottage', values: { colorway: 'ashen_slate', accentColor: '', footprintWidth: 4.4, roofStyle: 'steep_gothic', hasChimneyAndBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stark Hamlet Shack', values: { colorway: 'ashen_slate', accentColor: '', footprintWidth: 3.8, roofStyle: 'steep_gothic', hasChimneyAndBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Blood Moon Manor', values: { colorway: 'blood_moon', accentColor: '', footprintWidth: 5.0, roofStyle: 'crooked_spire', hasChimneyAndBrazier: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Ember Lit Watchhouse', values: { colorway: 'blight_moss', accentColor: '#FF5E2B', footprintWidth: 4.4, roofStyle: 'crooked_spire', hasChimneyAndBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spired Bare Lodge', values: { colorway: 'blood_moon', accentColor: '#E83B48', footprintWidth: 4.7, roofStyle: 'crooked_spire', hasChimneyAndBrazier: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gothic_wrought_iron_gate', 'cursed_village_well', 'gothic_street_lantern', 'plague_doctor_chibi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeFlaredRoof, evalFlaredRoofY, makeLatheProfile, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ashen_slate', 'blood_moon', 'blight_moss'], 'ashen_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 3.8, 5.0, 4.4);
    const roofStyle = pick(options.roofStyle, ['steep_gothic', 'crooked_spire'], 'steep_gothic');
    const hasChimneyAndBrazier = options.hasChimneyAndBrazier !== undefined ? Boolean(options.hasChimneyAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasChimneyAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ashen_slate: { plaster: '#C9C4BA', timber: '#433128', stone: '#5B626E', roof: '#2E3645', moss: '#3B4D3B', iron: '#2F343D', glow: '#FF6B2B' },
        blood_moon: { plaster: '#CFC2BC', timber: '#3D2724', stone: '#57545E', roof: '#5A2630', moss: '#4A3936', iron: '#2E2B33', glow: '#FF3B4E' },
        blight_moss: { plaster: '#C3C9BF', timber: '#3A3428', stone: '#545E5A', roof: '#29423D', moss: '#365840', iron: '#2C3534', glow: '#4CE88A' }
    };
    const pal = PALETTES[colorway] || PALETTES.ashen_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isSpire = roofStyle === 'crooked_spire';

    const L = strictLayout({
        S,
        plinthW: (footprintWidth + 1.05) * S,
        plinthH: 0.26 * S,
        plinthD: 4.85 * S,
        wallW: footprintWidth * S,
        wallH: 2.65 * S,
        wallD: 3.45 * S,
        wallTaper: Math.min(roleProfile.wallTaper || 0.92, 0.92),
        roofW: (footprintWidth + 0.95) * S,
        roofD: 4.35 * S,
        pitchH: (isSpire ? 2.45 : 2.10) * S,
        roofThick: 0.17 * S,
        roofSag: (isSpire ? 0.16 : 0.11) * S,
        doorX: -0.42 * S,
        isSpire,
        hasChimneyAndBrazier
    });

    const matPlaster = makeMat('mat_doom_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
    });
    const matTimber = makeMat('mat_doom_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matStone = makeMat('mat_doom_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRoof = makeMat('mat_doom_roof', 'primary_surface', {
        color: pal.roof, roughness: 0.58, metalness: 0.08, microKind: 'roof_tiles', weathering: 'subtle'
    });
    const matIron = makeMat('mat_doom_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matMoss = makeMat('mat_doom_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.85, metalness: 0.02
    });
    const matGlow = makeMat('mat_doom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ashen_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_doom_plaster) matByName.mat_doom_plaster.color.set(p.plaster);
        if (matByName.mat_doom_timber) matByName.mat_doom_timber.color.set(p.timber);
        if (matByName.mat_doom_stone) matByName.mat_doom_stone.color.set(p.stone);
        if (matByName.mat_doom_roof) matByName.mat_doom_roof.color.set(p.roof);
        if (matByName.mat_doom_moss) matByName.mat_doom_moss.color.set(p.moss);
        if (matByName.mat_doom_iron) matByName.mat_doom_iron.color.set(p.iron);
        if (matByName.mat_doom_glow) {
            matByName.mat_doom_glow.color.set(g);
            setDayEmissive(matByName.mat_doom_glow, g, 0.24);
            setNightEmissive(matByName.mat_doom_glow, g, 1.55);
        }
    });

    // Stepped stone plinth (non-coplanar tiers)
    const plinthBaseH = L.plinthH * 0.62;
    const plinthCapH = L.plinthH * 0.44;
    const plinthBase = markNamedPart(makeMesh('doom_plinth_base', makeRoundedBox(L.plinthW, plinthBaseH, L.plinthD, 0.07 * S, 2, 2.4), matStone));
    plinthBase.position.set(0, plinthBaseH * 0.5, 0);
    const plinthCap = makeMesh('doom_plinth_cap', makeRoundedBox(L.plinthW - 0.14 * S, plinthCapH, L.plinthD - 0.14 * S, 0.05 * S, 2, 2.45), matStone);
    plinthCap.position.set(0, plinthBaseH + plinthCapH * 0.5 - 0.015 * S, 0);
    animGroup.add(plinthBase, plinthCap);

    const plinthTopY = plinthBaseH + plinthCapH - 0.015 * S;
    const wallBaseY = plinthTopY - 0.02 * S;

    // Tapered gothic walls & protruding stone dado
    const wallMesh = markNamedPart(makeMesh('doom_main_walls', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.06 * S, 2, 2.45, L.wallTaper), matPlaster));
    wallMesh.position.set(0, wallBaseY + L.wallH * 0.5, 0);
    const dadoH = 0.64 * S;
    const stoneDado = markNamedPart(makeMesh('doom_stone_dado', makeRoundedBox(L.wallW + 0.10 * S, dadoH, L.wallD + 0.10 * S, 0.05 * S, 2, 2.5, 0.97), matStone));
    stoneDado.position.set(0, wallBaseY + dadoH * 0.5, 0);
    animGroup.add(wallMesh, stoneDado);

    // Chunky alternating stone quoins at all 4 corners
    const quoinGeoA = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.22 * S, 0.03 * S, 1, 2.5));
    const quoinGeoB = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.32 * S, 0.03 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (let qi = 0; qi < 5; qi++) {
                const qy = wallBaseY + dadoH + 0.16 * S + qi * 0.38 * S;
                const tFrac = (qy - wallBaseY) / L.wallH;
                const taperQ = 1 - (1 - L.wallTaper) * tFrac;
                const qMesh = makeMesh(`doom_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi}`, qi % 2 === 0 ? quoinGeoA : quoinGeoB, matStone);
                qMesh.position.set(sx * (L.wallW * 0.5 * taperQ - 0.04 * S), qy, sz * (L.wallD * 0.5 * taperQ - 0.04 * S));
                qMesh.rotation.y = (rand() - 0.5) * 0.04;
                animGroup.add(qMesh);
            }
        }
    }
    quoinGeoA.dispose(); quoinGeoB.dispose();

    // Half-timber mid belt & vertical corner/bay posts
    const beltY = wallBaseY + 1.38 * S;
    const beltTaper = 1 - (1 - L.wallTaper) * ((beltY - wallBaseY) / L.wallH);
    const timberBelt = makeMesh('doom_timber_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * beltTaper + 0.12 * S, 0.16 * S, L.wallD * beltTaper + 0.12 * S, 0.03 * S, 1, 2.5)), matTimber);
    timberBelt.position.set(0, beltY, 0);
    animGroup.add(timberBelt);

    const wallTopTaper = L.wallTaper;
    for (const sz of [-1, 1]) {
        const zBot = sz * (L.wallD * 0.5 + 0.01 * S);
        const zTop = sz * (L.wallD * 0.5 * wallTopTaper + 0.01 * S);
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `doom_brace_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.wallW * 0.42, wallBaseY + dadoH, zBot],
                [sx * L.wallW * 0.28 * wallTopTaper, wallBaseY + L.wallH - 0.08 * S, zTop],
                0.065 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    // Steep flared gothic roof (ridge along X for +Z front-facing house)
    const roofBaseY = wallBaseY + L.wallH - 0.07 * S;
    const roofMesh = markNamedPart(makeMesh('doom_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeY = roofBaseY + L.pitchH + 0.07 * S;
    const ridgeBeam = markNamedPart(makeMesh('doom_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimber));
    ridgeBeam.position.set(0, ridgeY, 0);
    animGroup.add(ridgeBeam);

    // Watertight wrought-iron gable finials at left/right ridge ends
    const finialGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.06 * S], [0.055 * S, 0.14 * S],
        [0.09 * S, 0.24 * S], [0.045 * S, 0.38 * S], [0.018 * S, 0.56 * S], [0, 0.66 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const fin = makeMesh(`doom_roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matIron);
        fin.position.set(sx * (L.roofW * 0.48), ridgeY + 0.06 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Exact gable walls on +/-X matching evalFlaredRoofY(..., 'x')
    const gHalfD = L.wallD * 0.46;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.46, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.20 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const g = makeMesh(`doom_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
        g.position.set(sx * (L.wallW * 0.44 * wallTopTaper), roofBaseY, 0);
        animGroup.add(g);
        // Timber king-post on gable exterior
        const kingPost = makeMesh(`doom_gable_kingpost_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, L.pitchH * 0.82, 0.16 * S, 0.02 * S, 1, 2.5), matTimber);
        kingPost.position.set(sx * (L.wallW * 0.44 * wallTopTaper + 0.08 * S), roofBaseY + L.pitchH * 0.42, 0);
        animGroup.add(kingPost);
    }
    gableGeo.dispose();

    // Optional crooked_spire roof structure: iron ridge cresting + front gothic attic dormer
    if (L.isSpire) {
        const crestRail = makeMesh('doom_ridge_crest_rail', makeRoundedBox(L.roofW * 0.78, 0.06 * S, 0.06 * S, 0.015 * S, 1, 2.5), matIron);
        crestRail.position.set(0, ridgeY + 0.22 * S, 0);
        animGroup.add(crestRail);
        const spikeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.028 * S, 0.16 * S], [0.008 * S, 0.34 * S], [0, 0.38 * S]], 6);
        for (let si = -2; si <= 2; si++) {
            const sp = makeMesh(`doom_ridge_spike_${si + 2}`, spikeGeo, matIron);
            sp.position.set(si * (L.roofW * 0.16), ridgeY + 0.12 * S, 0);
            animGroup.add(sp);
        }
        spikeGeo.dispose();

        const dormerX = -0.35 * S;
        const dormerZ = L.wallD * 0.28;
        const dormerBaseY = roofBaseY + L.pitchH * 0.36;
        const dormerBox = markNamedPart(makeMesh('doom_attic_dormer', makeRoundedBox(1.06 * S, 0.96 * S, 1.10 * S, 0.04 * S, 2, 2.5, 0.94), matTimber));
        dormerBox.position.set(dormerX, dormerBaseY + 0.46 * S, dormerZ);
        const dormerRoof = makeMesh('doom_dormer_roof', makeFlaredRoof(1.36 * S, 0.78 * S, 1.46 * S, 0.11 * S, 0.06 * S, { ridgeAxis: 'z' }), matRoof);
        dormerRoof.position.set(dormerX, dormerBaseY + 0.90 * S, dormerZ + 0.06 * S);
        const oculusFrame = makeMesh('doom_dormer_oculus_frame', makeRecessedPanel(0.54 * S, 0.54 * S, 0.14 * S, 0.07 * S, 0.08 * S, 0.014 * S), matIron);
        oculusFrame.position.set(dormerX, dormerBaseY + 0.50 * S, dormerZ + 0.53 * S);
        const oculusGlass = makeMesh('doom_dormer_oculus_glow', makeRoundedBox(0.36 * S, 0.36 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        oculusGlass.position.set(dormerX, dormerBaseY + 0.50 * S, dormerZ + 0.54 * S);
        animGroup.add(dormerBox, dormerRoof, oculusFrame, oculusGlass);
    }

    // Recessed heavy gothic front door + iron strap hinges + hooded porch + stone steps
    const doorW = 1.10 * S, doorH = 1.78 * S, doorD = 0.26 * S;
    const doorFrame = markNamedPart(makeMesh('doom_front_door', makeRecessedPanel(doorW, doorH, doorD, 0.11 * S, 0.18 * S, 0.02 * S), matTimber));
    doorFrame.position.set(L.doorX, wallBaseY + doorH * 0.5, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(doorFrame);

    for (const hy of [0.46 * S, 1.24 * S]) {
        const strap = makeMesh(`doom_door_hinge_${hy > 0.8 * S ? 'top' : 'bot'}`, makeRoundedBox(0.68 * S, 0.08 * S, 0.04 * S, 0.012 * S, 1, 2.5), matIron);
        strap.position.set(L.doorX - 0.08 * S, wallBaseY + hy, L.wallD * 0.5 + 0.04 * S);
        animGroup.add(strap);
    }
    const knocker = makeMesh('doom_door_knocker', makeRoundedBox(0.12 * S, 0.14 * S, 0.06 * S, 0.025 * S, 1, 2.4), matIron);
    knocker.position.set(L.doorX + 0.24 * S, wallBaseY + 0.90 * S, L.wallD * 0.5 + 0.06 * S);
    animGroup.add(knocker);

    // Pitched porch hood + diagonal braces
    const porchRoof = markNamedPart(makeMesh('doom_porch_hood', makeRoundedBox(1.58 * S, 0.13 * S, 0.78 * S, 0.03 * S, 2, 2.4), matRoof));
    porchRoof.position.set(L.doorX, wallBaseY + 1.96 * S, L.wallD * 0.5 + 0.36 * S);
    porchRoof.rotation.x = 0.32;
    animGroup.add(porchRoof);
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `doom_porch_brace_${sx > 0 ? 'l' : 'r'}`,
            [L.doorX + sx * 0.62 * S, wallBaseY + 1.44 * S, L.wallD * 0.5 - 0.02 * S],
            [L.doorX + sx * 0.62 * S, wallBaseY + 1.88 * S, L.wallD * 0.5 + 0.62 * S],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.03 * S }
        );
    }

    // Two stepped entry stones strictly clamped within plinth footprint
    const stepMaxZ = L.plinthD * 0.5 - 0.14 * S;
    const step1 = makeMesh('doom_entry_step_1', makeRoundedBox(1.38 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.5), matStone);
    step1.position.set(L.doorX, plinthTopY + 0.05 * S, Math.min(L.wallD * 0.5 + 0.28 * S, stepMaxZ - 0.18 * S));
    const step2 = makeMesh('doom_entry_step_2', makeRoundedBox(1.54 * S, 0.10 * S, 0.30 * S, 0.025 * S, 1, 2.5), matStone);
    step2.position.set(L.doorX, plinthTopY + 0.02 * S, Math.min(L.wallD * 0.5 + 0.56 * S, stepMaxZ - 0.08 * S));
    animGroup.add(step1, step2);

    // 512px gothic heraldic omen crest decal on door lintel
    const crestMat = makeCanvasDecal('mat_doom_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timber, primaryColor: '#D4A24C', accentColor: pal.roof });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });
    mountSurfaceDecal('doom_lintel_crest', doorFrame, crestMat, [0.46 * S, 0.46 * S], { face: '+z', offsetUV: [0, 0.58 * S], surfaceOffset: 0.012 * S, parent: animGroup });

    // Glowing barred gothic windows on all 4 facades + flanking storm shutters
    const winW = 0.80 * S, winH = 0.96 * S;
    const winFrameGeo = makeRecessedPanel(winW, winH, 0.18 * S, 0.08 * S, 0.11 * S, 0.016 * S);
    const winGlassGeo = makeRoundedBox(winW - 0.18 * S, winH - 0.18 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const sillGeo = makeRoundedBox(winW + 0.16 * S, 0.10 * S, 0.26 * S, 0.02 * S, 1, 2.5);
    const barGeo = makeRoundedBox(0.032 * S, winH - 0.16 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    const shutterGeo = makeRoundedBox(0.28 * S, winH - 0.04 * S, 0.055 * S, 0.014 * S, 1, 2.5);

    const winY = wallBaseY + 1.54 * S;
    const taperAtWin = 1 - (1 - L.wallTaper) * ((winY - wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);

    const windows = [
        [1, L.wallW * 0.24, L.wallD * 0.5 * taperAtWin + 0.03 * S, 0, -slopeZ, true],
        [2, -L.wallW * 0.22, -(L.wallD * 0.5 * taperAtWin + 0.03 * S), Math.PI, -slopeZ, true],
        [3, L.wallW * 0.5 * taperAtWin + 0.03 * S, 0.12 * S, Math.PI * 0.5, -slopeX, false],
        [4, -(L.wallW * 0.5 * taperAtWin + 0.03 * S), 0.12 * S, -Math.PI * 0.5, -slopeX, false]
    ];
    for (const [wi, wx, wz, ry, tilt, hasShutters] of windows) {
        const nx = Math.sin(ry), nz = Math.cos(ry);
        const tx = Math.cos(ry), tz = -Math.sin(ry);
        const wf = makeMesh(`doom_win_frame_${wi}`, winFrameGeo, matTimber);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`doom_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + nx * 0.02 * S, winY, wz + nz * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`doom_win_sill_${wi}`, sillGeo, matStone);
        ws.position.set(wx + nx * 0.05 * S, winY - winH * 0.5 - 0.02 * S, wz + nz * 0.05 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);

        // Twin vertical iron security bars proud of glass
        for (const bo of [-0.14 * S, 0.14 * S]) {
            const bar = makeMesh(`doom_win_bar_${wi}_${bo > 0 ? 'a' : 'b'}`, barGeo, matIron);
            bar.position.set(wx + nx * 0.065 * S + tx * bo, winY, wz + nz * 0.065 * S + tz * bo);
            bar.rotation.set(0, ry, 0);
            bar.rotateX(tilt);
            animGroup.add(bar);
        }

        if (hasShutters) {
            for (const sgn of [-1, 1]) {
                const sh = makeMesh(`doom_shutter_${wi}_${sgn > 0 ? 'l' : 'r'}`, shutterGeo, matTimber);
                sh.position.set(wx + nx * 0.05 * S + tx * (sgn * (winW * 0.5 + 0.16 * S)), winY, wz + nz * 0.05 * S + tz * (sgn * (winW * 0.5 + 0.16 * S)));
                sh.rotation.set(0, ry + sgn * (0.14 + (rand() - 0.5) * 0.06), (rand() - 0.5) * 0.04);
                animGroup.add(sh);
            }
        }
    }
    winFrameGeo.dispose(); winGlassGeo.dispose(); sillGeo.dispose(); barGeo.dispose(); shutterGeo.dispose();

    // Rear cellar lean-to & stacked firewood logs (back-3/4 visual richness)
    const leanW = 1.45 * S, leanH = 1.18 * S, leanD = 0.64 * S;
    const leanX = L.wallW * 0.18;
    const leanZ = -(L.wallD * 0.5 + leanD * 0.42);
    const leanBody = markNamedPart(makeMesh('doom_rear_leanto', makeRoundedBox(leanW, leanH, leanD, 0.04 * S, 2, 2.5, 0.94), matStone));
    leanBody.position.set(leanX, wallBaseY + leanH * 0.5, leanZ);
    const leanRoof = makeMesh('doom_rear_leanto_roof', makeRoundedBox(leanW + 0.22 * S, 0.12 * S, leanD + 0.28 * S, 0.03 * S, 2, 2.4), matRoof);
    leanRoof.position.set(leanX, wallBaseY + leanH + 0.04 * S, leanZ - 0.04 * S);
    leanRoof.rotation.x = -0.34;
    animGroup.add(leanBody, leanRoof);

    const logGeo = makeLatheProfile([[0, -0.34 * S], [0.09 * S, -0.34 * S], [0.095 * S, 0], [0.088 * S, 0.34 * S], [0, 0.34 * S]], 8);
    for (const [li, lx, ly] of [[1, -0.22 * S, 0.09 * S], [2, -0.02 * S, 0.09 * S], [3, -0.12 * S, 0.24 * S]]) {
        const log = makeMesh(`doom_firewood_${li}`, logGeo, matTimber);
        log.position.set(leanX - leanW * 0.5 - 0.26 * S + lx, plinthTopY + ly, leanZ + 0.06 * S);
        log.rotation.set(Math.PI * 0.5, (rand() - 0.5) * 0.12, 0);
        animGroup.add(log);
    }
    logGeo.dispose();

    // Grounded blight-moss shrubs clamped cleanly on plinth corners
    const shrubGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.22, scaleY: 0.78, scaleZ: 1.08 });
    const maxBushX = L.plinthW * 0.5 - 0.38 * S;
    const maxBushZ = L.plinthD * 0.5 - 0.38 * S;
    for (const [bi, bx, bz] of [
        [1, Math.min(L.wallW * 0.44, maxBushX), Math.min(L.wallD * 0.5 + 0.28 * S, maxBushZ)],
        [2, -Math.min(L.wallW * 0.46, maxBushX), -Math.min(L.wallD * 0.5 + 0.24 * S, maxBushZ)]
    ]) {
        const bush = makeMesh(`doom_blight_shrub_${bi}`, shrubGeo, matMoss);
        bush.position.set(bx, plinthTopY + 0.15 * S, bz);
        animGroup.add(bush);
    }
    shrubGeo.dispose();

    // Hero asymmetric accents: crooked stone chimney + iron spark cage + hanging omen lantern + plinth brazier
    let chimneyTopPos = null;
    if (L.hasChimneyAndBrazier) {
        const chimX = L.wallW * 0.33, chimZ = -L.wallD * 0.22;
        const chimH = L.wallH + L.pitchH + 0.48 * S;
        const chimney = markNamedPart(makeMesh('doom_crooked_chimney', makeRoundedBox(0.72 * S, chimH, 0.72 * S, 0.05 * S, 2, 2.5, 0.84), matStone));
        chimney.position.set(chimX, wallBaseY + chimH * 0.5, chimZ);
        chimney.rotation.z = -0.045;
        const chimCrownY = wallBaseY + chimH + 0.04 * S;
        const chimCollar = makeMesh('doom_chimney_collar', makeRoundedBox(0.84 * S, 0.18 * S, 0.84 * S, 0.04 * S, 2, 2.5), matStone);
        chimCollar.position.set(chimX + 0.08 * S, chimCrownY, chimZ);
        const chimCap = makeMesh('doom_chimney_iron_cap', makeRoundedBox(0.74 * S, 0.09 * S, 0.74 * S, 0.025 * S, 1, 2.5), matIron);
        chimCap.position.set(chimX + 0.08 * S, chimCrownY + 0.34 * S, chimZ);
        animGroup.add(chimney, chimCollar, chimCap);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                makeStrutBetween(
                    `doom_chim_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    [chimX + 0.08 * S + sx * 0.28 * S, chimCrownY + 0.06 * S, chimZ + sz * 0.28 * S],
                    [chimX + 0.08 * S + sx * 0.24 * S, chimCrownY + 0.32 * S, chimZ + sz * 0.24 * S],
                    0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S }
                );
            }
        }
        chimneyTopPos = [chimX + 0.08 * S, chimCrownY + 0.42 * S, chimZ];

        // Hanging wrought-iron omen lantern bridged by twin iron chains
        const lanX = L.wallW * 0.44;
        const lanArmY = wallBaseY + 2.26 * S;
        const lanZ = Math.min(L.wallD * 0.5 + 0.50 * S, L.plinthD * 0.5 - 0.28 * S);
        makeStrutBetween('doom_lantern_bracket', [lanX, lanArmY, L.wallD * 0.5 - 0.04 * S], [lanX, lanArmY, lanZ + 0.10 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('doom_lantern_brace', [lanX, lanArmY - 0.32 * S, L.wallD * 0.5 - 0.04 * S], [lanX, lanArmY, lanZ - 0.12 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        const lanBodyY = lanArmY - 0.40 * S;
        for (const dz of [-0.07 * S, 0.07 * S]) {
            makeStrutBetween(`doom_lantern_chain_${dz > 0 ? 'f' : 'b'}`, [lanX, lanArmY, lanZ + dz], [lanX, lanBodyY + 0.18 * S, lanZ + dz], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const lanCap = makeMesh('doom_lantern_cap', makeRoundedBox(0.28 * S, 0.10 * S, 0.28 * S, 0.025 * S, 1, 2.5, 0.65), matIron);
        lanCap.position.set(lanX, lanBodyY + 0.18 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('doom_lantern_glow', makeRoundedBox(0.18 * S, 0.26 * S, 0.18 * S, 0.025 * S, 1, 2.5), matGlow, false));
        lanCore.position.set(lanX, lanBodyY, lanZ);
        const lanBase = makeMesh('doom_lantern_base', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanBodyY - 0.15 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);

        // Grounded wrought-iron ember brazier strictly clamped inside plinth
        const brX = -Math.min(L.wallW * 0.44, L.plinthW * 0.5 - 0.38 * S);
        const brZ = Math.min(L.wallD * 0.5 + 0.34 * S, L.plinthD * 0.5 - 0.38 * S);
        const brPed = markNamedPart(makeMesh('doom_brazier_pedestal', makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.22 * S, 0.10 * S], [0.13 * S, 0.22 * S],
            [0.11 * S, 0.54 * S], [0.26 * S, 0.68 * S], [0.28 * S, 0.80 * S], [0.20 * S, 0.80 * S], [0, 0.68 * S]
        ], 10), matIron));
        brPed.position.set(brX, plinthTopY - 0.015 * S, brZ);
        const brEmber = makeMesh('doom_brazier_embers', makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0 }), matGlow, false);
        brEmber.position.set(brX, plinthTopY + 0.72 * S, brZ);
        animGroup.add(brPed, brEmber);
    }

    // Mandatory building sockets + role-driven sockets
    addSocket('front_entry', animGroup, [L.doorX, plinthTopY, Math.min(L.wallD * 0.5 + 0.42 * S, L.plinthD * 0.5 - 0.12 * S)], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, ridgeY + 0.14 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [L.wallW * 0.24, wallBaseY + 0.90 * S, L.wallD * 0.5 + 0.06 * S], [0, 0, 0], { accepts: ['prop_small'] });
    if (chimneyTopPos) {
        addSocket('vfx_exhaust', animGroup, chimneyTopPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    // Analytical colliders (base + pitched roof envelope)
    addAutoCollider([plinthBase, wallMesh, stoneDado], { name: 'col_doom_house_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, ridgeBeam], { name: 'col_doom_house_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}