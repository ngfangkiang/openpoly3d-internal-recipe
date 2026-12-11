// Asset: harbor_concrete_quay | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// 6m modular reinforced concrete harbor quay with seawall fenders, mooring bollards, crane rails & dock safety gear.
export const meta = {
    id: 'harbor_concrete_quay',
    name: 'Harbor Concrete Quay',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_quay_6m', 'tiling_surface', 'mooring_berth'],
    sceneTags: ['harbor', 'quay', 'concrete', 'dock', 'pier', 'seawall', 'port', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_concrete', options: ['weathered_concrete', 'naval_industrial', 'nordic_granite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        quayHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.4, max: 2.2, step: 0.2 },
        fenderCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasDockSafety: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Commercial Harbor Quay', values: { colorway: 'weathered_concrete', accentColor: '', quayHeight: 1.8, fenderCount: 3, hasDockSafety: true, nightMode: false } },
        compact_min: { label: 'Low Bare Pier Wall', values: { colorway: 'weathered_concrete', accentColor: '', quayHeight: 1.4, fenderCount: 2, hasDockSafety: false, nightMode: false } },
        grand_max: { label: 'Deep-Water Naval Berth', values: { colorway: 'naval_industrial', accentColor: '', quayHeight: 2.2, fenderCount: 4, hasDockSafety: true, nightMode: false } },
        night_or_state: { label: 'Night Fog-Beacon Quay', values: { colorway: 'naval_industrial', accentColor: '#FF9E2C', quayHeight: 2.0, fenderCount: 3, hasDockSafety: true, nightMode: true } },
        alt_silhouette: { label: 'Nordic Granite Wharf', values: { colorway: 'nordic_granite', accentColor: '#00E5FF', quayHeight: 1.6, fenderCount: 4, hasDockSafety: false, nightMode: false } }
    },
    relatedAssets: ['harbor_gantry_crane', 'harbor_shipping_container', 'harbor_tugboat_vessel', 'harbor_lighthouse_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_concrete', 'naval_industrial', 'nordic_granite'], 'weathered_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const quayHeight = clamp(options.quayHeight, 1.4, 2.2, 1.8);
    const fenderCount = clampInt(options.fenderCount, 2, 4, 3);
    const hasDockSafety = options.hasDockSafety !== undefined ? Boolean(options.hasDockSafety) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, quayHeight, fenderCount, hasDockSafety, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_concrete: { concrete: '#8A8F96', wet: '#586068', coping: '#A4AAB0', hazard: '#E8B735', iron: '#3A414A', rubber: '#262A30', safety: '#D64038', glow: '#FF9E2C' },
        naval_industrial: { concrete: '#6A727D', wet: '#414952', coping: '#858E99', hazard: '#F2C94C', iron: '#2F3640', rubber: '#20242A', safety: '#E0483E', glow: '#00E5FF' },
        nordic_granite: { concrete: '#7D7B78', wet: '#4D5254', coping: '#9B968E', hazard: '#DF9B35', iron: '#353C45', rubber: '#24282E', safety: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        snap: 6.0,
        quayW: 4.8,
        quayH: quayHeight,
        footingH: 0.28,
        copingH: 0.22,
        copingW: 0.56,
        curbW: 0.34,
        curbH: 0.14,
        wallInsetX: 0.08,
        railX1: -0.35,
        railX2: -1.65,
        bollardX: 2.02
    });

    const matConcrete = makeMat('mat_quay_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWet = makeMat('mat_quay_wet', 'stone_mineral', {
        color: pal.wet, roughness: 0.64, metalness: 0.04,
        microTexture: true, microKind: 'stone'
    });
    const matCoping = makeMat('mat_quay_coping', 'stone_mineral', {
        color: pal.coping, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone'
    });
    const matHazard = makeMat('mat_quay_hazard', 'primary_surface', {
        color: pal.hazard, roughness: 0.56, metalness: 0.04
    });
    const matIron = makeMat('mat_quay_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matRubber = makeMat('mat_quay_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.78, metalness: 0.04,
        microTexture: true, microKind: 'rubber'
    });
    const matSafety = makeMat('mat_quay_safety', 'cloth_accent', {
        color: pal.safety, roughness: 0.42, metalness: 0.05
    });
    const matWhite = makeMat('mat_quay_white', 'secondary_trim', {
        color: '#F2F4F7', roughness: 0.48, metalness: 0.04
    });
    const matGlow = makeMat('mat_quay_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_quay_concrete) matByName.mat_quay_concrete.color.set(p.concrete);
        if (matByName.mat_quay_wet) matByName.mat_quay_wet.color.set(p.wet);
        if (matByName.mat_quay_coping) matByName.mat_quay_coping.color.set(p.coping);
        if (matByName.mat_quay_hazard) matByName.mat_quay_hazard.color.set(p.hazard);
        if (matByName.mat_quay_iron) matByName.mat_quay_iron.color.set(p.iron);
        if (matByName.mat_quay_safety) matByName.mat_quay_safety.color.set(p.safety);
        if (matByName.mat_quay_beacon) {
            matByName.mat_quay_beacon.color.set(g);
            setDayEmissive(matByName.mat_quay_beacon, g, 0.24);
            setNightEmissive(matByName.mat_quay_beacon, g, 1.55);
        }
    });

    const footing = markNamedPart(makeMesh(
        'quay_tide_footing',
        makeRoundedBox(L.quayW + 0.08, L.footingH, L.snap, 0.025, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matWet
    ));
    footing.position.set(0.04, L.footingH * 0.5, 0);
    animGroup.add(footing);

    const caissonH = L.quayH - L.footingH - L.copingH + 0.02;
    const caissonW = L.quayW - L.wallInsetX;
    const caisson = markNamedPart(makeMesh(
        'quay_caisson_body',
        makeRoundedBox(caissonW, caissonH, L.snap, 0.022, { segments: 1, smoothness: 2.5, flatAxes: ['z'] }),
        matConcrete
    ));
    caisson.position.set(-L.wallInsetX * 0.5, L.footingH + caissonH * 0.5 - 0.01, 0);
    animGroup.add(caisson);

    const apronDeck = markNamedPart(makeMesh(
        'quay_apron_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.quayW, L.copingH, L.snap, 0.024, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matCoping
    ));
    apronDeck.position.set(0, L.quayH - L.copingH * 0.5, 0);
    animGroup.add(apronDeck);

    const copingBeam = markNamedPart(makeMesh(
        'quay_waterside_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.copingW, 0.046, L.snap, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] })),
        matCoping
    ));
    copingBeam.position.set(L.quayW * 0.5 - L.copingW * 0.5 - 0.018, L.quayH + 0.013, 0);
    animGroup.add(copingBeam);

    const hazardStripe = markNamedPart(makeMesh(
        'quay_hazard_stripe',
        makeRoundedBox(0.14, 0.024, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matHazard
    ));
    hazardStripe.position.set(L.quayW * 0.5 - L.copingW - 0.14, L.quayH + 0.008, 0);
    animGroup.add(hazardStripe);

    const landCurb = markNamedPart(makeMesh(
        'quay_landward_curb',
        bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH + 0.02, L.snap, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matCoping
    ));
    landCurb.position.set(-L.quayW * 0.5 + L.curbW * 0.5 + 0.014, L.quayH + L.curbH * 0.5 - 0.01, 0);
    animGroup.add(landCurb);

    const railBaseGeo = makeRoundedBox(0.15, 0.018, L.snap, 0.004, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });
    const railHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.032, L.snap, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));
    for (const [ri, rx] of [[1, L.railX1], [2, L.railX2]]) {
        const rBase = makeMesh(`quay_crane_rail_base_${ri}`, railBaseGeo, matWet);
        rBase.position.set(rx, L.quayH + 0.004, 0);
        const rHead = markNamedPart(makeMesh(`quay_crane_rail_${ri}`, railHeadGeo, matIron));
        rHead.position.set(rx, L.quayH + 0.024, 0);
        animGroup.add(rBase, rHead);
    }
    railBaseGeo.dispose();
    railHeadGeo.dispose();

    const seawallOuterX = L.quayW * 0.5 - L.wallInsetX;
    const buttressH = Math.max(0.55, L.quayH - L.footingH - L.copingH - 0.06);
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, buttressH, 0.34, 0.018, 1, 2.5));
    for (const [bi, bz] of [[1, -2.66], [2, 2.66]]) {
        const but = makeMesh(`quay_seawall_buttress_${bi}`, buttressGeo, matConcrete);
        but.position.set(seawallOuterX + 0.02, L.footingH + buttressH * 0.5 + 0.02, bz);
        animGroup.add(but);
    }
    buttressGeo.dispose();

    const ladderZ = fenderCount === 3 ? -1.05 : 0.0;
    const ladderH = Math.min(1.12, L.quayH - L.footingH - L.copingH - 0.08);
    const ladderRecess = markNamedPart(makeMesh(
        'quay_ladder_recess',
        makeRecessedPanel(0.18, ladderH, 0.64, 0.07, 0.13, 0.012, { upAxis: '+x' }),
        matWet
    ));
    ladderRecess.position.set(seawallOuterX - 0.04, L.footingH + ladderH * 0.5 + 0.04, ladderZ);
    animGroup.add(ladderRecess);

    const railPostGeo = new THREE.CylinderGeometry(0.018, 0.018, ladderH - 0.08, 6);
    for (const [si, szOff] of [[1, -0.21], [2, 0.21]]) {
        const lRail = makeMesh(`quay_ladder_rail_${si}`, railPostGeo, matIron);
        lRail.position.set(seawallOuterX + 0.005, L.footingH + ladderH * 0.5 + 0.04, ladderZ + szOff);
        animGroup.add(lRail);
    }
    railPostGeo.dispose();

    const rungGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.44, 6);
    rungGeo.rotateX(Math.PI * 0.5);
    const rungCount = 4;
    for (let r = 0; r < rungCount; r++) {
        const ry = L.footingH + 0.18 + (r / (rungCount - 1)) * (ladderH - 0.26);
        const rung = makeMesh(`quay_ladder_rung_${r + 1}`, rungGeo, matIron);
        rung.position.set(seawallOuterX + 0.012, ry, ladderZ);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    const fenderSpanZ = fenderCount === 2 ? [-1.7, 1.7]
        : fenderCount === 3 ? [-2.1, 0.0, 2.1]
            : [-2.15, -0.82, 0.82, 2.15];
    const fenderH = Math.min(0.86, L.quayH - L.footingH - L.copingH - 0.14);
    const fenderY = L.quayH - L.copingH - fenderH * 0.5 - 0.06;
    const plateGeo = makeRoundedBox(0.06, fenderH + 0.10, 0.44, 0.010, 1, 2.5);
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, fenderH, 0.34, 0.075, 2, 2.3));
    const strapGeo = makeRoundedBox(0.18, 0.06, 0.40, 0.010, 1, 2.6);

    for (let fi = 0; fi < fenderSpanZ.length; fi++) {
        const fz = fenderSpanZ[fi];
        const plate = makeMesh(`quay_fender_plate_${fi + 1}`, plateGeo, matIron);
        plate.position.set(seawallOuterX + 0.01, fenderY, fz);
        const bumper = markNamedPart(makeMesh(`quay_rubber_fender_${fi + 1}`, bumperGeo, matRubber));
        bumper.position.set(seawallOuterX + 0.12, fenderY, fz);
        const strapTop = makeMesh(`quay_fender_strap_t_${fi + 1}`, strapGeo, matIron);
        strapTop.position.set(seawallOuterX + 0.07, fenderY + fenderH * 0.32, fz);
        const strapBot = makeMesh(`quay_fender_strap_b_${fi + 1}`, strapGeo, matIron);
        strapBot.position.set(seawallOuterX + 0.07, fenderY - fenderH * 0.32, fz);
        animGroup.add(plate, bumper, strapTop, strapBot);
    }
    plateGeo.dispose();
    bumperGeo.dispose();
    strapGeo.dispose();

    const bolBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.048, 0.42, 0.012, 1, 2.5));
    const bolBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.14, 0], [0.135, 0.06], [0.105, 0.24],
        [0.12, 0.34], [0.155, 0.38], [0.145, 0.43], [0, 0.44]
    ], 12));
    const bolHornGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.44, 8);
    bolHornGeo.rotateX(Math.PI * 0.5);
    const boltGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.036, 6);

    for (const [bi, bz] of [[1, -1.85], [2, 1.85]]) {
        const by = L.quayH + 0.036;
        const bBase = makeMesh(`quay_bollard_base_${bi}`, bolBaseGeo, matIron);
        bBase.position.set(L.bollardX, by + 0.016, bz);
        const bBody = markNamedPart(makeMesh(`quay_mooring_bollard_${bi}`, bolBodyGeo, matIron));
        bBody.position.set(L.bollardX, by + 0.025, bz);
        const bHorn = makeMesh(`quay_bollard_horn_${bi}`, bolHornGeo, matIron);
        bHorn.position.set(L.bollardX, by + 0.31, bz);
        animGroup.add(bBase, bBody, bHorn);

        for (const sx of [-0.14, 0.14]) {
            for (const sz of [-0.14, 0.14]) {
                const bolt = makeMesh(`quay_bollard_bolt_${bi}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matCoping);
                bolt.position.set(L.bollardX + sx, by + 0.042, bz + sz);
                animGroup.add(bolt);
            }
        }
    }
    bolBaseGeo.dispose();
    bolBodyGeo.dispose();
    bolHornGeo.dispose();
    boltGeo.dispose();

    const drainRecess = markNamedPart(makeMesh(
        'quay_deck_drain',
        makeRecessedPanel(0.42, 0.06, 0.58, 0.05, 0.04, 0.008, { upAxis: '+y' }),
        matIron
    ));
    drainRecess.position.set(-1.0, L.quayH - 0.018, 1.45);
    animGroup.add(drainRecess);

    const grateGeo = makeRoundedBox(0.32, 0.014, 0.032, 0.004, 1, 2.6);
    for (let gi = -1; gi <= 1; gi++) {
        const bar = makeMesh(`quay_drain_grate_${gi + 2}`, grateGeo, matIron);
        bar.position.set(-1.0, L.quayH + 0.002, 1.45 + gi * 0.12);
        animGroup.add(bar);
    }
    grateGeo.dispose();

    const landHatch = markNamedPart(makeMesh(
        'quay_utility_hatch',
        makeRecessedPanel(0.14, 0.56, 0.72, 0.06, 0.09, 0.010, { upAxis: '-x' }),
        matIron
    ));
    landHatch.position.set(-L.quayW * 0.5 + 0.04, L.footingH + caissonH * 0.52, -0.85);
    animGroup.add(landHatch);

    const matBerthDecal = makeCanvasDecal('mat_quay_berth_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        ctx2d.fillRect(16, 18, w - 32, 22);
        ctx2d.fillRect(16, h - 40, w - 32, 22);
        ctx2d.fillStyle = '#F2F4F7';
        ctx2d.font = 'bold 88px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BERTH 04', w * 0.5, h * 0.52, w - 64);
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.02, transparent: true, polygonOffset: true });
    mountSurfaceDecal('quay_berth_decal', apronDeck, matBerthDecal, [1.52, 0.76], {
        face: '+y', offsetUV: [0.62, -0.35], surfaceOffset: 0.0045, parent: animGroup
    });

    if (hasDockSafety) {
        const curbTopY = L.quayH + L.curbH;
        const safetyX = -L.quayW * 0.5 + L.curbW * 0.5 + 0.014;

        const lampZ = -1.65;
        const lampBase = makeMesh('quay_lamp_base', makeRoundedBox(0.24, 0.14, 0.24, 0.02, 1, 2.5), matIron);
        lampBase.position.set(safetyX, curbTopY + 0.05, lampZ);
        const lampPole = markNamedPart(makeMesh('quay_lamp_pole', new THREE.CylinderGeometry(0.045, 0.062, 1.38, 8), matIron));
        lampPole.position.set(safetyX, curbTopY + 0.78, lampZ);
        const lampHead = makeMesh('quay_lamp_hood', makeLatheProfile([[0, 0], [0.16, 0.02], [0.14, 0.10], [0.06, 0.16], [0, 0.18]], 8), matIron);
        lampHead.position.set(safetyX, curbTopY + 1.54, lampZ);
        const lampLens = markNamedPart(makeMesh('quay_lamp_lens', new THREE.CylinderGeometry(0.095, 0.088, 0.18, 8), matGlow, false));
        lampLens.position.set(safetyX, curbTopY + 1.46, lampZ);
        animGroup.add(lampBase, lampPole, lampHead, lampLens);

        const buoyZ = 1.42;
        const buoyPost = markNamedPart(makeMesh('quay_lifering_post', makeRoundedBox(0.09, 1.18, 0.09, 0.014, 1, 2.5), matIron));
        buoyPost.position.set(safetyX, curbTopY + 0.57, buoyZ);
        const buoyBoard = makeMesh('quay_lifering_board', makeRoundedBox(0.05, 0.56, 0.56, 0.012, 1, 2.5), matWhite);
        buoyBoard.position.set(safetyX + 0.05, curbTopY + 0.86, buoyZ);
        const buoyRingGeo = new THREE.TorusGeometry(0.21, 0.058, 7, 14);
        buoyRingGeo.rotateY(Math.PI * 0.5);
        const buoyRing = markNamedPart(makeMesh('quay_lifering_buoy', buoyRingGeo, matSafety));
        buoyRing.position.set(safetyX + 0.11, curbTopY + 0.86, buoyZ);
        buoyRingGeo.dispose();

        const bandGeo = makeRoundedBox(0.125, 0.055, 0.125, 0.010, 1, 2.5);
        for (const [bi, byOff, bzOff] of [[1, 0.21, 0], [2, -0.21, 0], [3, 0, 0.21], [4, 0, -0.21]]) {
            const band = makeMesh(`quay_lifering_band_${bi}`, bandGeo, matWhite);
            band.position.set(safetyX + 0.11, curbTopY + 0.86 + byOff, buoyZ + bzOff);
            animGroup.add(band);
        }
        bandGeo.dispose();
        animGroup.add(buoyPost, buoyBoard, buoyRing);

        const studGeo = makeRoundedBox(0.09, 0.026, 0.09, 0.008, 1, 2.6);
        for (const [si, sz] of [[1, -2.55], [2, 0.0], [3, 2.55]]) {
            const stud = makeMesh(`quay_edge_beacon_${si}`, studGeo, matGlow, false);
            stud.position.set(L.quayW * 0.5 - 0.10, L.quayH + 0.040, sz);
            animGroup.add(stud);
        }
        studGeo.dispose();
    }

    addSocket('entry_port', animGroup, [0, L.quayH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.quayH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(animGroup, { name: 'col_quay_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}