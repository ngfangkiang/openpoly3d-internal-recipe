// Asset: taj_mahal_mausoleum | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | 27.8m Mughal Marble Mausoleum

export const meta = {
    id: 'taj_mahal_mausoleum',
    name: 'Taj Mahal Marble Mausoleum',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 11.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'architectural_monument'],
    sceneTags: ['landmark', 'monument', 'mausoleum', 'taj_mahal', 'marble', 'dome', 'minaret', 'architecture', 'city'],
    region: ['south_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'makrana_ivory', options: ['makrana_ivory', 'sunset_rose', 'moonlight_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMinarets: { type: 'boolean', group: 'structure', default: true },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Makrana Ivory Hero',
            values: { colorway: 'makrana_ivory', accentColor: '', domeRatio: 1.0, hasMinarets: true, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Agra Dawn Pavilion',
            values: { colorway: 'sunset_rose', accentColor: '', domeRatio: 0.88, hasMinarets: true, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Imperial Grand Monument',
            values: { colorway: 'makrana_ivory', accentColor: '', domeRatio: 1.18, hasMinarets: true, hasFloodlights: true, nightMode: false, scale: 1.08 }
        },
        night_or_state: {
            label: 'Moonlight Marble Night',
            values: { colorway: 'moonlight_jade', accentColor: '#7FE5FF', domeRatio: 1.05, hasMinarets: true, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Central Dome Sanctuary',
            values: { colorway: 'sunset_rose', accentColor: '#FF9E2C', domeRatio: 1.1, hasMinarets: false, hasFloodlights: false, nightMode: false, scale: 0.98 }
        }
    },
    relatedAssets: ['mughal_charbagh_reflecting_pool', 'red_sandstone_darwaza_gate', 'carved_marble_garden_pavilion', 'mughal_brass_terrace_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeSmoothBlob, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['makrana_ivory', 'sunset_rose', 'moonlight_jade'], 'makrana_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRatio = clamp(options.domeRatio, 0.85, 1.2, 1.0);
    const hasMinarets = options.hasMinarets !== undefined ? Boolean(options.hasMinarets) : true;
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRatio, hasMinarets, hasFloodlights, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        makrana_ivory: { marble: '#F2EDE4', sandstone: '#A85542', inlay: '#4F5763', brass: '#D4A24C', water: '#4CA9B8', foliage: '#2E6F40', glow: '#FF9E2C' },
        sunset_rose: { marble: '#F0D9CE', sandstone: '#964535', inlay: '#4D4250', brass: '#C88D3E', water: '#4A8FA3', foliage: '#356B3D', glow: '#FFB347' },
        moonlight_jade: { marble: '#DCE6EE', sandstone: '#3D4656', inlay: '#2A3342', brass: '#C4CED8', water: '#3C7E9E', foliage: '#25553E', glow: '#7FE5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.makrana_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const subBaseH = 0.76 * S;
    const plinthH = 1.72 * S;
    const plinthTopY = subBaseH + plinthH - 0.04 * S;
    const bodyH = 9.4 * S;
    const roofY = plinthTopY + bodyH - 0.06 * S;
    const drumH = 3.8 * S * domeRatio;
    const domeH = 7.9 * S * domeRatio;
    const finialH = 3.6 * S * domeRatio;

    const L = strictLayout({
        S,
        subBaseW: 21.6 * S,
        subBaseH,
        plinthW: 19.6 * S,
        plinthH,
        plinthTopY,
        bodyHalfW: 5.6 * S,
        bodyChamfer: 1.45 * S,
        bodyH,
        roofY,
        pishtaqW: 4.55 * S,
        pishtaqH: 10.5 * S,
        pishtaqD: 0.92 * S,
        rDrum: 3.35 * S,
        drumH,
        domeH,
        finialH,
        domeBaseY: roofY + drumH - 0.08 * S,
        spireBaseY: roofY + drumH + domeH - 0.14 * S,
        minaretOffset: 8.35 * S,
        minaretH: 16.4 * S * domeRatio,
        rMinaretBase: 0.96 * S,
        rMinaretTop: 0.62 * S,
        chhatriOffset: 3.72 * S,
        rChhatri: 1.08 * S,
        hasMinarets,
        hasFloodlights
    });

    const matMarble = makeMat('mat_tm_marble', 'primary_surface', {
        color: pal.marble, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'stone', aoMode: 'warm'
    });
    const matSandstone = makeMat('mat_tm_sandstone', 'stone_mineral', {
        color: pal.sandstone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', aoMode: 'warm'
    });
    const matInlay = makeMat('mat_tm_inlay', 'secondary_trim', {
        color: pal.inlay, roughness: 0.62, metalness: 0.05, aoMode: 'cool'
    });
    const matBrass = makeMat('mat_tm_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWater = makeMat('mat_tm_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.18
    });
    const matFoliage = makeMat('mat_tm_foliage', 'wood_natural', {
        color: pal.foliage, roughness: 0.86, metalness: 0.02
    });
    const matGlow = makeMat('mat_tm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.makrana_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tm_marble) matByName.mat_tm_marble.color.set(p.marble);
        if (matByName.mat_tm_sandstone) matByName.mat_tm_sandstone.color.set(p.sandstone);
        if (matByName.mat_tm_inlay) matByName.mat_tm_inlay.color.set(p.inlay);
        if (matByName.mat_tm_brass) matByName.mat_tm_brass.color.set(p.brass);
        if (matByName.mat_tm_water) matByName.mat_tm_water.color.set(p.water);
        if (matByName.mat_tm_foliage) matByName.mat_tm_foliage.color.set(p.foliage);
        if (matByName.mat_tm_glow) {
            matByName.mat_tm_glow.color.set(g);
            setDayEmissive(matByName.mat_tm_glow, g, 0.25);
            setNightEmissive(matByName.mat_tm_glow, g, 1.55);
        }
    });

    // 1. Primary Terrace & Stepped Plinth
    const subBase = markNamedPart(makeMesh(
        'taj_sandstone_terrace',
        makeRoundedBox(L.subBaseW, L.subBaseH, L.subBaseW, 0.14 * S, 2, 2.5),
        matSandstone
    ));
    subBase.position.set(0, L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const plinth = markNamedPart(makeMesh(
        'taj_marble_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.14 * S, 2, 2.5),
        matMarble
    ));
    plinth.position.set(0, L.subBaseH + L.plinthH * 0.5 - 0.04 * S, 0);
    animGroup.add(plinth);

    const plinthBand = makeMesh(
        'taj_plinth_inlay_band',
        makeRoundedBox(L.plinthW + 0.16 * S, 0.24 * S, L.plinthW + 0.16 * S, 0.06 * S, 1, 2.5),
        matInlay
    );
    plinthBand.position.set(0, L.plinthTopY - 0.16 * S, 0);
    animGroup.add(plinthBand);

    // Non-overlapping front ceremonial stairs (+Z)
    for (let si = 0; si < 3; si++) {
        const sw = (5.4 - si * 0.45) * S;
        const sh = (0.72 * S);
        const sd = (1.9 - si * 0.52) * S;
        const step = makeMesh(`taj_front_stair_${si + 1}`, makeRoundedBox(sw, sh, sd, 0.06 * S, 1, 2.5), si === 0 ? matSandstone : matMarble);
        step.position.set(0, sh * 0.5 + si * (sh - 0.04 * S), L.plinthW * 0.5 + 0.15 * S + (2 - si) * 0.26 * S);
        animGroup.add(step);
    }

    // Perimeter plinth parapet balustrades (clear of corner minaret footprints)
    const railLongGeo = makeRoundedBox(13.2 * S, 0.42 * S, 0.26 * S, 0.05 * S, 1, 2.5);
    const railSideGeo = makeRoundedBox(0.26 * S, 0.42 * S, 13.2 * S, 0.05 * S, 1, 2.5);
    const railBack = makeMesh('taj_parapet_back', railLongGeo, matMarble);
    railBack.position.set(0, L.plinthTopY + 0.18 * S, -L.plinthW * 0.5 + 0.24 * S);
    const railL = makeMesh('taj_parapet_left', railSideGeo, matMarble);
    railL.position.set(L.plinthW * 0.5 - 0.24 * S, L.plinthTopY + 0.18 * S, 0);
    const railR = makeMesh('taj_parapet_right', railSideGeo, matMarble);
    railR.position.set(-L.plinthW * 0.5 + 0.24 * S, L.plinthTopY + 0.18 * S, 0);
    animGroup.add(railBack, railL, railR);
    railLongGeo.dispose();
    railSideGeo.dispose();

    const railFrontSegGeo = makeRoundedBox(3.7 * S, 0.42 * S, 0.26 * S, 0.05 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rf = makeMesh(`taj_parapet_front_${sx > 0 ? 'l' : 'r'}`, railFrontSegGeo, matMarble);
        rf.position.set(sx * 4.75 * S, L.plinthTopY + 0.18 * S, L.plinthW * 0.5 - 0.24 * S);
        animGroup.add(rf);
    }
    railFrontSegGeo.dispose();

    // 2. Central Chamfered Octagonal-Square Mausoleum Body
    const hw = L.bodyHalfW;
    const ch = L.bodyChamfer;
    const octPts = [
        [-hw + ch, -hw],
        [hw - ch, -hw],
        [hw, -hw + ch],
        [hw, hw - ch],
        [hw - ch, hw],
        [-hw + ch, hw],
        [-hw, hw - ch],
        [-hw, -hw + ch]
    ];
    const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.bodyH, 0.14 * S, { axis: 'y', bevelSegments: 2 }));
    bodyGeo.computeBoundingBox();
    const mainBody = markNamedPart(makeMesh('taj_mausoleum_body', bodyGeo, matMarble));
    mainBody.position.set(0, L.plinthTopY - 0.06 * S - bodyGeo.boundingBox.min.y, 0);
    animGroup.add(mainBody);
    bodyGeo.dispose();

    const roofCorniceGeo = makeBeveledExtrude(
        octPts.map(([px, pz]) => [px * 1.03, pz * 1.03]),
        0.48 * S,
        0.08 * S,
        { axis: 'y', bevelSegments: 1 }
    );
    roofCorniceGeo.computeBoundingBox();
    const roofCornice = makeMesh('taj_roof_cornice', roofCorniceGeo, matInlay);
    roofCornice.position.set(0, L.roofY - 0.26 * S - roofCorniceGeo.boundingBox.min.y, 0);
    animGroup.add(roofCornice);
    roofCorniceGeo.dispose();

    // 3. Four Grand Pishtaqs (Central Recessed Iwans on +Z, -Z, +X, -X) + Flanking Bays
    const guldastaGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.18 * S, 1.35 * S], [0.25 * S, 1.55 * S], [0.12 * S, 1.85 * S], [0, 2.05 * S]
    ], lodSeg(10, 8));
    const flankBayZGeo = makeRecessedPanel(1.38 * S, 7.6 * S, 0.44 * S, 0.22 * S, 0.22 * S, 0.05 * S, { face: '+z' });
    const flankBayNegZGeo = makeRecessedPanel(1.38 * S, 7.6 * S, 0.44 * S, 0.22 * S, 0.22 * S, 0.05 * S, { face: '-z' });
    const flankBayXGeo = makeRecessedPanel(0.44 * S, 7.6 * S, 1.38 * S, 0.22 * S, 0.22 * S, 0.05 * S, { face: '+x' });
    const flankBayNegXGeo = makeRecessedPanel(0.44 * S, 7.6 * S, 1.38 * S, 0.22 * S, 0.22 * S, 0.05 * S, { face: '-x' });

    const cardinalDefs = [
        { tag: 'f', face: '+z', pos: [0, L.plinthTopY + L.pishtaqH * 0.5 - 0.05 * S, hw + 0.26 * S], dims: [L.pishtaqW, L.pishtaqH, L.pishtaqD], rotY: 0, flankGeo: flankBayZGeo, axis: 'z', dir: 1 },
        { tag: 'b', face: '-z', pos: [0, L.plinthTopY + L.pishtaqH * 0.5 - 0.05 * S, -(hw + 0.26 * S)], dims: [L.pishtaqW, L.pishtaqH, L.pishtaqD], rotY: Math.PI, flankGeo: flankBayNegZGeo, axis: 'z', dir: -1 },
        { tag: 'l', face: '+x', pos: [hw + 0.26 * S, L.plinthTopY + L.pishtaqH * 0.5 - 0.05 * S, 0], dims: [L.pishtaqD, L.pishtaqH, L.pishtaqW], rotY: Math.PI * 0.5, flankGeo: flankBayXGeo, axis: 'x', dir: 1 },
        { tag: 'r', face: '-x', pos: [-(hw + 0.26 * S), L.plinthTopY + L.pishtaqH * 0.5 - 0.05 * S, 0], dims: [L.pishtaqD, L.pishtaqH, L.pishtaqW], rotY: -Math.PI * 0.5, flankGeo: flankBayNegXGeo, axis: 'x', dir: -1 }
    ];

    let frontHeaderHost = null;

    for (const c of cardinalDefs) {
        const pGeo = makeRecessedPanel(c.dims[0], c.dims[1], c.dims[2], 0.58 * S, 0.52 * S, 0.06 * S, { face: c.face });
        const pMesh = markNamedPart(makeMesh(`taj_pishtaq_${c.tag}`, pGeo, matMarble));
        pMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
        animGroup.add(pMesh);
        pGeo.dispose();

        // Glowing recessed inner archway screen (strictly proud of recess back)
        const screenW = c.axis === 'z' ? 2.85 * S : 0.14 * S;
        const screenD = c.axis === 'z' ? 0.14 * S : 2.85 * S;
        const screenMesh = makeMesh(`taj_iwan_screen_${c.tag}`, makeRoundedBox(screenW, 6.2 * S, screenD, 0.04 * S, 1, 2.5), matGlow, false);
        const screenOffset = hw + 0.26 * S + c.dir * (L.pishtaqD * 0.5 - 0.44 * S);
        screenMesh.position.set(
            c.axis === 'x' ? screenOffset : 0,
            L.plinthTopY + 3.25 * S,
            c.axis === 'z' ? screenOffset : 0
        );
        animGroup.add(screenMesh);

        // Pishtaq top entablature header (flat host for front 512px calligraphy plaque)
        const hW = c.axis === 'z' ? L.pishtaqW + 0.24 * S : L.pishtaqD + 0.18 * S;
        const hD = c.axis === 'z' ? L.pishtaqD + 0.18 * S : L.pishtaqW + 0.24 * S;
        const headerMesh = makeMesh(`taj_pishtaq_header_${c.tag}`, makeRoundedBox(hW, 1.18 * S, hD, 0.07 * S, 1, 2.5), matMarble);
        headerMesh.position.set(c.pos[0], L.plinthTopY + L.pishtaqH - 0.45 * S, c.pos[2]);
        animGroup.add(headerMesh);
        if (c.tag === 'f') frontHeaderHost = headerMesh;

        // Twin Guldasta pinnacles atop each pishtaq
        for (const sSide of [-1, 1]) {
            const gul = makeMesh(`taj_guldasta_${c.tag}_${sSide > 0 ? 'l' : 'r'}`, guldastaGeo, matBrass);
            gul.position.set(
                c.axis === 'z' ? sSide * (L.pishtaqW * 0.48) : c.pos[0],
                L.plinthTopY + L.pishtaqH + 0.08 * S,
                c.axis === 'x' ? sSide * (L.pishtaqW * 0.48) : c.pos[2]
            );
            animGroup.add(gul);

            // Flanking 2-story arched wall niches
            const bay = makeMesh(`taj_flank_bay_${c.tag}_${sSide > 0 ? 'l' : 'r'}`, c.flankGeo, matMarble);
            bay.position.set(
                c.axis === 'z' ? sSide * 3.22 * S : c.dir * (hw + 0.14 * S),
                L.plinthTopY + 4.05 * S,
                c.axis === 'x' ? sSide * 3.22 * S : c.dir * (hw + 0.14 * S)
            );
            animGroup.add(bay);
        }
    }
    guldastaGeo.dispose();
    flankBayZGeo.dispose();
    flankBayNegZGeo.dispose();
    flankBayXGeo.dispose();
    flankBayNegXGeo.dispose();

    // 512px Pietra-Dura Mughal Calligraphy Plaque on Front Pishtaq Header
    const matPlaque = makeCanvasDecal('mat_tm_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EAE2D4';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.inlay;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(26, 26, w - 52, h - 52);
        ctx2d.fillStyle = pal.inlay;
        for (let i = 0; i < 7; i++) {
            const cx = 64 + i * 64;
            ctx2d.beginPath();
            ctx2d.arc(cx, h * 0.5, 14, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TAJ MAHAL · AGRA', w * 0.5, h * 0.5, w - 96);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });
    if (frontHeaderHost) {
        mountSurfaceDecal('taj_front_calligraphy_plaque', frontHeaderHost, matPlaque, [3.6 * S, 0.88 * S], {
            face: '+z', surfaceOffset: 0.020 * S, parent: animGroup
        });
    }

    // 4. High Cylindrical Drum, Bulbous Amrud Onion Dome & Gilded Kalasha Finial
    const drumSegs = lodSeg(24, 16);
    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.06, 0],
        [L.rDrum * 1.06, 0.42 * S],
        [L.rDrum, 0.58 * S],
        [L.rDrum, L.drumH - 0.34 * S],
        [L.rDrum * 1.05, L.drumH - 0.16 * S],
        [L.rDrum * 1.02, L.drumH],
        [0, L.drumH]
    ], drumSegs);
    const mainDrum = markNamedPart(makeMesh('taj_dome_drum', drumGeo, matMarble));
    mainDrum.position.set(0, L.roofY - 0.06 * S, 0);
    animGroup.add(mainDrum);
    drumGeo.dispose();

    const drumRibbonGeo = wrapRibbonOnSurface(L.rDrum + 0.06 * S, L.roofY + 0.85 * S, L.roofY + L.drumH - 0.75 * S, {
        turns: 1.0, samples: 28, thickness: 0.10 * S, width: 0.28 * S, embed: 0.02 * S
    });
    animGroup.add(markNamedPart(makeMesh('taj_drum_inlay_ribbon', drumRibbonGeo, matInlay)));
    drumRibbonGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum * 0.96, 0],
        [L.rDrum * 0.94, L.domeH * 0.08],
        [L.rDrum * 1.11, L.domeH * 0.24],
        [L.rDrum * 1.19, L.domeH * 0.42],
        [L.rDrum * 1.12, L.domeH * 0.58],
        [L.rDrum * 0.91, L.domeH * 0.74],
        [L.rDrum * 0.58, L.domeH * 0.87],
        [L.rDrum * 0.26, L.domeH * 0.96],
        [L.rDrum * 0.14, L.domeH],
        [0, L.domeH]
    ], drumSegs);
    const mainDome = markNamedPart(makeMesh('taj_main_onion_dome', domeGeo, matMarble));
    mainDome.position.set(0, L.domeBaseY, 0);
    animGroup.add(mainDome);
    domeGeo.dispose();

    const lotusGeo = makeLatheProfile([
        [0, 0], [0.85 * S, 0], [0.95 * S, 0.22 * S], [0.55 * S, 0.52 * S], [0.22 * S, 0.78 * S], [0, 0.82 * S]
    ], lodSeg(16, 12));
    const lotusCap = markNamedPart(makeMesh('taj_dome_lotus_crown', lotusGeo, matBrass));
    lotusCap.position.set(0, L.spireBaseY - 0.22 * S, 0);
    animGroup.add(lotusCap);
    lotusGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.20 * S, 0],
        [0.14 * S, L.finialH * 0.18],
        [0.44 * S, L.finialH * 0.30],
        [0.12 * S, L.finialH * 0.44],
        [0.34 * S, L.finialH * 0.56],
        [0.10 * S, L.finialH * 0.70],
        [0.24 * S, L.finialH * 0.80],
        [0.06 * S, L.finialH * 0.95],
        [0, L.finialH]
    ], lodSeg(14, 10));
    const mainFinial = markNamedPart(makeMesh('taj_kalasha_finial', finialGeo, matBrass));
    mainFinial.position.set(0, L.spireBaseY + 0.42 * S, 0);
    animGroup.add(mainFinial);
    finialGeo.dispose();

    const spireBeacon = makeMesh('taj_spire_beacon', new THREE.SphereGeometry(0.24 * S, 10, 8), matGlow, false);
    spireBeacon.position.set(0, L.spireBaseY + L.finialH + 0.54 * S, 0);
    animGroup.add(spireBeacon);

    // 5. Four Corner Roof Chhatris (Domed Kiosks around Main Dome)
    const chhatriBaseGeo = makeLatheProfile([
        [0, 0], [L.rChhatri * 1.12, 0], [L.rChhatri * 1.08, 0.48 * S], [0, 0.48 * S]
    ], 8);
    const chhatriPillarGeo = new THREE.CylinderGeometry(0.11 * S, 0.13 * S, 1.95 * S, 6);
    const chhatriDomeGeo = makeLatheProfile([
        [0, 0],
        [L.rChhatri * 1.16, 0],
        [L.rChhatri * 1.18, 0.18 * S],
        [L.rChhatri * 0.96, 0.36 * S],
        [L.rChhatri * 1.05, 0.95 * S],
        [L.rChhatri * 0.78, 1.55 * S],
        [L.rChhatri * 0.24, 1.98 * S],
        [0, 2.08 * S]
    ], lodSeg(14, 10));
    const miniFinialGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.18 * S, 0.36 * S], [0.07 * S, 0.72 * S], [0, 0.95 * S]
    ], 8);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.chhatriOffset;
            const cz = sz * L.chhatriOffset;
            const cBase = makeMesh(`taj_chhatri_base_${cTag}`, chhatriBaseGeo, matMarble);
            cBase.position.set(cx, L.roofY - 0.06 * S, cz);
            animGroup.add(cBase);

            for (let pi = 0; pi < 4; pi++) {
                const ang = (pi + 0.5) * Math.PI * 0.5;
                const pil = makeMesh(`taj_chhatri_pillar_${cTag}_${pi + 1}`, chhatriPillarGeo, matMarble);
                pil.position.set(cx + Math.cos(ang) * L.rChhatri * 0.82, L.roofY + 1.32 * S, cz + Math.sin(ang) * L.rChhatri * 0.82);
                animGroup.add(pil);
            }

            const cDome = markNamedPart(makeMesh(`taj_chhatri_dome_${cTag}`, chhatriDomeGeo, matMarble));
            cDome.position.set(cx, L.roofY + 2.22 * S, cz);
            animGroup.add(cDome);

            const cFin = makeMesh(`taj_chhatri_finial_${cTag}`, miniFinialGeo, matBrass);
            cFin.position.set(cx, L.roofY + 4.24 * S, cz);
            animGroup.add(cFin);
        }
    }
    chhatriBaseGeo.dispose();
    chhatriPillarGeo.dispose();
    chhatriDomeGeo.dispose();

    // 6. Optional Four Corner Minarets (Structure Knob: hasMinarets)
    if (L.hasMinarets) {
        const minBaseGeo = makeLatheProfile([
            [0, 0], [L.rMinaretBase * 1.35, 0], [L.rMinaretBase * 1.28, 1.15 * S], [0, 1.15 * S]
        ], 8);
        const minShaftGeo = makeLatheProfile([
            [0, 0], [L.rMinaretBase, 0], [L.rMinaretTop, L.minaretH], [0, L.minaretH]
        ], lodSeg(14, 10));
        const minPillarGeo = new THREE.CylinderGeometry(0.08 * S, 0.09 * S, 1.45 * S, 6);
        const minDomeGeo = makeLatheProfile([
            [0, 0],
            [L.rMinaretTop * 1.35, 0],
            [L.rMinaretTop * 1.15, 0.35 * S],
            [L.rMinaretTop * 1.22, 0.85 * S],
            [L.rMinaretTop * 0.72, 1.42 * S],
            [0, 1.65 * S]
        ], lodSeg(12, 8));

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const mTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const mx = sx * L.minaretOffset;
                const mz = sz * L.minaretOffset;

                const mBase = markNamedPart(makeMesh(`taj_minaret_base_${mTag}`, minBaseGeo, matMarble));
                mBase.position.set(mx, L.plinthTopY - 0.06 * S, mz);
                animGroup.add(mBase);

                const mShaft = markNamedPart(makeMesh(`taj_minaret_shaft_${mTag}`, minShaftGeo, matMarble));
                mShaft.position.set(mx, L.plinthTopY + 1.02 * S, mz);
                animGroup.add(mShaft);

                // Three projecting circular minaret balconies
                for (let bi = 1; bi <= 3; bi++) {
                    const t = bi * 0.29;
                    const rAt = L.rMinaretBase + (L.rMinaretTop - L.rMinaretBase) * t;
                    const balGeo = makeLatheProfile([
                        [0, 0], [rAt + 0.06 * S, 0], [rAt + 0.36 * S, 0.28 * S], [rAt + 0.36 * S, 0.62 * S], [rAt + 0.02 * S, 0.62 * S], [0, 0.62 * S]
                    ], lodSeg(14, 10));
                    const bal = makeMesh(`taj_minaret_balcony_${mTag}_${bi}`, balGeo, matInlay);
                    bal.position.set(mx, L.plinthTopY + 1.02 * S + L.minaretH * t, mz);
                    animGroup.add(bal);
                    balGeo.dispose();
                }

                const topY = L.plinthTopY + 1.02 * S + L.minaretH;
                for (let pi = 0; pi < 4; pi++) {
                    const ang = (pi + 0.5) * Math.PI * 0.5;
                    const mp = makeMesh(`taj_minaret_pillar_${mTag}_${pi + 1}`, minPillarGeo, matMarble);
                    mp.position.set(mx + Math.cos(ang) * L.rMinaretTop * 0.85, topY + 0.68 * S, mz + Math.sin(ang) * L.rMinaretTop * 0.85);
                    animGroup.add(mp);
                }

                const mDome = makeMesh(`taj_minaret_dome_${mTag}`, minDomeGeo, matMarble);
                mDome.position.set(mx, topY + 1.36 * S, mz);
                animGroup.add(mDome);

                const mFin = makeMesh(`taj_minaret_finial_${mTag}`, miniFinialGeo, matBrass);
                mFin.position.set(mx, topY + 2.96 * S, mz);
                animGroup.add(mFin);
            }
        }
        minBaseGeo.dispose();
        minShaftGeo.dispose();
        minPillarGeo.dispose();
        minDomeGeo.dispose();
    }
    miniFinialGeo.dispose();

    // 7. Front Reflecting Pool & Hero Asymmetric Terrace Accents (Cypress Planter + Heritage Stele)
    const poolRim = markNamedPart(makeMesh(
        'taj_reflecting_pool_rim',
        makeRecessedPanel(3.4 * S, 0.52 * S, 2.8 * S, 0.34 * S, 0.28 * S, 0.05 * S, { face: '+y' }),
        matMarble
    ));
    poolRim.position.set(0, L.plinthTopY + 0.22 * S, L.bodyHalfW + 2.35 * S);
    animGroup.add(poolRim);

    const poolWater = makeMesh(
        'taj_reflecting_pool_water',
        makeRoundedBox(2.68 * S, 0.14 * S, 2.08 * S, 0.03 * S, 1, 2.5),
        matWater,
        false
    );
    poolWater.position.set(0, L.plinthTopY + 0.30 * S, L.bodyHalfW + 2.35 * S);
    animGroup.add(poolWater);

    // Hero Asymmetric Accent 1: Sculpted Mughal Cypress Planter on Front-Left Terrace (+X, +Z)
    const planter = makeMesh('taj_cypress_planter', makeRoundedBox(1.15 * S, 0.72 * S, 1.15 * S, 0.08 * S, 1, 2.5), matSandstone);
    planter.position.set(4.95 * S, L.plinthTopY + 0.32 * S, L.bodyHalfW + 2.15 * S);
    animGroup.add(planter);

    const cypressGeo = makeSmoothBlob(0.56 * S, { wSeg: 10, hSeg: 10, amp: 0.06, freq: 3.0, scaleX: 0.85, scaleY: 3.1, scaleZ: 0.85, seed: 17 });
    const cypressTree = markNamedPart(makeMesh('taj_terrace_cypress', cypressGeo, matFoliage));
    cypressTree.position.set(4.95 * S, L.plinthTopY + 2.18 * S, L.bodyHalfW + 2.15 * S);
    animGroup.add(cypressTree);
    cypressGeo.dispose();

    // Hero Asymmetric Accent 2: Carved Marble Heritage Stele on Front-Right Terrace (-X, +Z)
    const stele = makeMesh('taj_heritage_stele', makeRoundedBox(0.95 * S, 1.85 * S, 0.36 * S, 0.06 * S, 1, 2.5, 0.88), matMarble);
    stele.position.set(-4.85 * S, L.plinthTopY + 0.88 * S, L.bodyHalfW + 2.25 * S);
    stele.rotation.y = 0.24;
    animGroup.add(stele);

    // 8. Optional Mughal Terrace Floodlight Lanterns (Structure Knob: hasFloodlights)
    if (L.hasFloodlights) {
        const lampPostGeo = makeRoundedBox(0.54 * S, 1.15 * S, 0.54 * S, 0.08 * S, 1, 2.5, 0.84);
        const lampCapGeo = makeLatheProfile([[0, 0], [0.36 * S, 0], [0.22 * S, 0.28 * S], [0, 0.42 * S]], 8);
        const lensGeo = new THREE.SphereGeometry(0.24 * S, 8, 6);
        const lampCoords = [
            [-0.62, 0.72, 'r_f'],
            [0.62, 0.72, 'l_f'],
            [-0.62, -0.72, 'r_b'],
            [0.62, -0.72, 'l_b']
        ];
        for (const [fx, fz, lTag] of lampCoords) {
            const post = makeMesh(`taj_floodlight_post_${lTag}`, lampPostGeo, matBrass);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.40 * S, embed: 0.04 * S });
            animGroup.add(post);

            const lens = makeMesh(`taj_floodlight_lens_${lTag}`, lensGeo, matGlow, false);
            lens.position.set(post.position.x, post.position.y + 0.62 * S, post.position.z);
            animGroup.add(lens);

            const lCap = makeMesh(`taj_floodlight_cap_${lTag}`, lampCapGeo, matBrass);
            lCap.position.set(post.position.x, post.position.y + 0.80 * S, post.position.z);
            animGroup.add(lCap);
        }
        lampPostGeo.dispose();
        lampCapGeo.dispose();
        lensGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.bodyHalfW + 0.95 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.spireBaseY + L.finialH + 0.92 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.plinthTopY + 5.2 * S, L.bodyHalfW + 0.78 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([subBase, plinth], { name: 'col_taj_terrace', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([mainBody, mainDrum, mainDome], { name: 'col_taj_mausoleum', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}