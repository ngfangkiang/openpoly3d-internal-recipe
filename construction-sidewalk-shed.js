// Asset: construction_sidewalk_shed | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Modular 2.0m urban construction sidewalk shed bay with steel scaffold columns, corrugated deck,
// painted parapet fascia, 512px overhead work signage, under-deck LED lighting, and optional safety gear/upper rail.

export const meta = {
    id: 'construction_sidewalk_shed',
    name: 'Construction Sidewalk Shed',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pedestrian_walkway', 'night_lighting', 'tiling_facade'],
    sceneTags: ['construction', 'sidewalk_shed', 'scaffolding', 'modular', 'city', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nyc_hunter_green', options: ['nyc_hunter_green', 'hazard_amber', 'civic_steel_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.9, min: 2.5, max: 3.3, step: 0.2 },
        parapetHeight: { type: 'number', group: 'proportion', default: 0.95, min: 0.75, max: 1.15, step: 0.1 },
        hasSafetyGear: { type: 'boolean', group: 'structure', default: true },
        hasUpperScaffolding: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'NYC Green Sidewalk Shed', values: { colorway: 'nyc_hunter_green', accentColor: '', wallHeight: 2.9, parapetHeight: 0.95, hasSafetyGear: true, hasUpperScaffolding: false, nightMode: false } },
        compact_min: { label: 'Low Bare Canopy', values: { colorway: 'nyc_hunter_green', accentColor: '', wallHeight: 2.5, parapetHeight: 0.75, hasSafetyGear: false, hasUpperScaffolding: false, nightMode: false } },
        grand_max: { label: 'Heavy Renovation Rig', values: { colorway: 'hazard_amber', accentColor: '', wallHeight: 3.3, parapetHeight: 1.15, hasSafetyGear: true, hasUpperScaffolding: true, nightMode: false } },
        night_or_state: { label: 'Night Lit Walkway', values: { colorway: 'nyc_hunter_green', accentColor: '#FFBE42', wallHeight: 2.9, parapetHeight: 1.05, hasSafetyGear: true, hasUpperScaffolding: true, nightMode: true } },
        alt_silhouette: { label: 'Civic Blue Scaffolding', values: { colorway: 'civic_steel_blue', accentColor: '#FF9E2C', wallHeight: 3.1, parapetHeight: 0.85, hasSafetyGear: false, hasUpperScaffolding: true, nightMode: false } }
    },
    relatedAssets: ['construction_tower_crane_base', 'portable_site_generator', 'urban_jersey_barrier_kit', 'modular_steel_scaffold_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nyc_hunter_green', 'hazard_amber', 'civic_steel_blue'], 'nyc_hunter_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.5, 3.3, 2.9);
    const parapetHeight = clamp(options.parapetHeight, 0.75, 1.15, 0.95);
    const hasSafetyGear = options.hasSafetyGear !== undefined ? Boolean(options.hasSafetyGear) : true;
    const hasUpperScaffolding = Boolean(options.hasUpperScaffolding);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, parapetHeight, hasSafetyGear, hasUpperScaffolding, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nyc_hunter_green: { parapet: '#2C5E44', steel: '#3A4652', concrete: '#8E949C', curb: '#767D86', hazard: '#F2B729', light: '#FFF1C9' },
        hazard_amber: { parapet: '#D99B26', steel: '#363C44', concrete: '#8A8F96', curb: '#70767E', hazard: '#E85D2A', light: '#FFE6A8' },
        civic_steel_blue: { parapet: '#2B5B8C', steel: '#424D5A', concrete: '#9298A0', curb: '#78808A', hazard: '#F4C430', light: '#E4F6FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nyc_hunter_green;
    const lightHex = resolveHex(accentColor, pal.light);

    const L = strictLayout({
        shedW: 2.0,
        shedD: 2.2,
        curbH: 0.16,
        clearH: wallHeight,
        parapetH: parapetHeight,
        deckThick: 0.14,
        beamH: 0.18,
        postX: 0.86,
        postZFront: 0.74,
        postZRear: -0.84,
        rPost: 0.044,
        deckBotY: 0.16 + wallHeight,
        deckTopY: 0.16 + wallHeight + 0.14,
        parapetTopY: 0.16 + wallHeight + 0.14 + parapetHeight,
        upperRailH: 0.96,
        totalH: 0.16 + wallHeight + 0.14 + parapetHeight + (hasUpperScaffolding ? 0.96 : 0),
        hasSafetyGear,
        hasUpperScaffolding
    });

    const matConcrete = makeMat('mat_shed_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matCurb = makeMat('mat_shed_curb', 'stone_mineral', {
        color: pal.curb, roughness: 0.85, metalness: 0.03, aoYRange: [0, L.totalH]
    });
    const matParapet = makeMat('mat_shed_parapet', 'wood_natural', {
        color: pal.parapet, roughness: 0.68, metalness: 0.04, aoYRange: [0, L.totalH], weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_shed_timber', 'wood_natural', {
        color: '#8C6239', roughness: 0.76, metalness: 0.02, aoYRange: [0, L.totalH]
    });
    const matSteel = makeMat('mat_shed_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.74, microKind: 'panel_lines', aoYRange: [0, L.totalH]
    });
    const matGalv = makeMat('mat_shed_galvanized', 'metal_hardware', {
        color: '#B4BFC9', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_shed_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.44, metalness: 0.06
    });
    const matConeOrange = makeMat('mat_shed_cone_orange', 'secondary_trim', {
        color: '#F26419', roughness: 0.40, metalness: 0.04
    });
    const matConeStripe = makeMat('mat_shed_cone_stripe', 'secondary_trim', {
        color: '#F4F7FA', roughness: 0.30, metalness: 0.08
    });
    const matRubber = makeMat('mat_shed_rubber', 'secondary_trim', {
        color: '#2A2E35', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matLight = makeMat('mat_shed_led_tube', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.06,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.22,
        nightEmissive: lightHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nyc_hunter_green;
        const lHex = rHex(applied.accentColor, p.light);
        if (matByName.mat_shed_parapet) matByName.mat_shed_parapet.color.set(p.parapet);
        if (matByName.mat_shed_steel) matByName.mat_shed_steel.color.set(p.steel);
        if (matByName.mat_shed_concrete) matByName.mat_shed_concrete.color.set(p.concrete);
        if (matByName.mat_shed_curb) matByName.mat_shed_curb.color.set(p.curb);
        if (matByName.mat_shed_hazard) matByName.mat_shed_hazard.color.set(p.hazard);
        if (matByName.mat_shed_led_tube) {
            matByName.mat_shed_led_tube.color.set(lHex);
            setDayEmissive(matByName.mat_shed_led_tube, lHex, 0.22);
            setNightEmissive(matByName.mat_shed_led_tube, lHex, 1.55);
        }
    });

    const sidewalkSlab = markNamedPart(makeMesh('shed_sidewalk_slab', makeRoundedBox(L.shedW, L.curbH, 1.98, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matConcrete));
    sidewalkSlab.position.set(0, L.curbH * 0.5, -0.11);
    animGroup.add(sidewalkSlab);

    const curbStone = markNamedPart(makeMesh('shed_curb_stone', makeRoundedBox(L.shedW, L.curbH + 0.008, 0.22, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matCurb));
    curbStone.position.set(0, (L.curbH + 0.008) * 0.5, 0.99);
    animGroup.add(curbStone);

    const jointGroove = makeMesh('shed_sidewalk_joint', makeRoundedBox(0.036, 0.012, 1.88, 0.004, 1, 2.5), matCurb);
    jointGroove.position.set(0, L.curbH + 0.002, -0.11);
    animGroup.add(jointGroove);

    const colH = L.clearH - L.beamH + 0.04;
    const colGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, colH, 10);
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.042, 0.20, 0.008, 1, 2.6));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125, 0.095, 0.125, 0.010, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.024, 6);

    const postCoords = [
        ['fl', L.postX, L.postZFront],
        ['fr', -L.postX, L.postZFront],
        ['rl', L.postX, L.postZRear],
        ['rr', -L.postX, L.postZRear]
    ];
    for (const [tag, px, pz] of postCoords) {
        const basePlate = makeMesh(`shed_baseplate_${tag}`, plateGeo, matGalv);
        basePlate.position.set(px, L.curbH + 0.016, pz);
        animGroup.add(basePlate);

        for (const bx of [-0.068, 0.068]) {
            for (const bz of [-0.068, 0.068]) {
                const bolt = makeMesh(`shed_anchor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'c' : 'd'}`, boltGeo, matSteel);
                bolt.position.set(px + bx, L.curbH + 0.042, pz + bz);
                animGroup.add(bolt);
            }
        }

        const col = markNamedPart(makeMesh(`shed_column_${tag}`, colGeo, matSteel));
        col.position.set(px, L.curbH + 0.02 + colH * 0.5, pz);
        animGroup.add(col);

        const collarLow = makeMesh(`shed_coupler_low_${tag}`, clampGeo, matGalv);
        collarLow.position.set(px, L.curbH + 0.42, pz);
        const collarTop = makeMesh(`shed_coupler_top_${tag}`, clampGeo, matGalv);
        collarTop.position.set(px, L.deckBotY - L.beamH - 0.14, pz);
        animGroup.add(collarLow, collarTop);
    }
    colGeo.dispose(); plateGeo.dispose(); clampGeo.dispose(); boltGeo.dispose();

    const rearLedgerY1 = L.curbH + 0.42;
    const rearLedgerY2 = L.deckBotY - L.beamH - 0.14;
    const rearLedgerGeo = makeRoundedBox(L.shedW, 0.056, 0.056, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const rearLedgerLow = makeMesh('shed_rear_ledger_low', rearLedgerGeo, matGalv);
    rearLedgerLow.position.set(0, rearLedgerY1, L.postZRear);
    const rearLedgerHigh = makeMesh('shed_rear_ledger_high', rearLedgerGeo, matGalv);
    rearLedgerHigh.position.set(0, rearLedgerY2, L.postZRear);
    animGroup.add(rearLedgerLow, rearLedgerHigh);
    rearLedgerGeo.dispose();

    makeStrutBetween('shed_rear_xbrace_a', [-L.postX, rearLedgerY1, L.postZRear + 0.016], [L.postX, rearLedgerY2, L.postZRear + 0.016], 0.022, matGalv, { parent: animGroup, embed: 0.02 });
    makeStrutBetween('shed_rear_xbrace_b', [L.postX, rearLedgerY1, L.postZRear - 0.016], [-L.postX, rearLedgerY2, L.postZRear - 0.016], 0.022, matGalv, { parent: animGroup, embed: 0.02 });

    const girderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shedW, L.beamH, 0.14, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }));
    const frontGirder = markNamedPart(makeMesh('shed_front_girder', girderGeo, matSteel));
    frontGirder.position.set(0, L.deckBotY - L.beamH * 0.5, L.postZFront);
    const rearGirder = markNamedPart(makeMesh('shed_rear_girder', girderGeo, matSteel));
    rearGirder.position.set(0, L.deckBotY - L.beamH * 0.5, L.postZRear);
    animGroup.add(frontGirder, rearGirder);
    girderGeo.dispose();

    const crossBeamGeo = makeRoundedBox(0.11, L.beamH - 0.02, 1.78, 0.010, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cb = markNamedPart(makeMesh(`shed_cross_beam_${tag}`, crossBeamGeo, matSteel));
        cb.position.set(sgn * L.postX, L.deckBotY - L.beamH * 0.5, -0.05);
        animGroup.add(cb);

        makeStrutBetween(`shed_knee_brace_f_${tag}`, [sgn * L.postX, L.deckBotY - L.beamH - 0.36, L.postZFront], [sgn * L.postX, L.deckBotY - L.beamH, L.postZFront - 0.34], 0.024, matGalv, { parent: animGroup, embed: 0.02 });
        makeStrutBetween(`shed_knee_brace_r_${tag}`, [sgn * L.postX, L.deckBotY - L.beamH - 0.36, L.postZRear], [sgn * L.postX, L.deckBotY - L.beamH, L.postZRear + 0.34], 0.024, matGalv, { parent: animGroup, embed: 0.02 });
    }
    crossBeamGeo.dispose();

    const roofDeck = markNamedPart(makeMesh('shed_roof_deck', makeRoundedBox(L.shedW, L.deckThick, 2.04, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matTimber));
    roofDeck.position.set(0, L.deckBotY + L.deckThick * 0.5, -0.03);
    animGroup.add(roofDeck);

    const ribGeo = makeRoundedBox(L.shedW, 0.036, 0.12, 0.008, { segments: 1, smoothness: 2.4, flatAxes: ['x'] });
    for (let ri = 0; ri < 6; ri++) {
        const rz = -0.84 + ri * 0.31;
        const rib = makeMesh(`shed_deck_corrugation_${ri + 1}`, ribGeo, matGalv);
        rib.position.set(0, L.deckTopY + 0.012, rz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const parapetWall = markNamedPart(makeMesh('shed_parapet_fascia', makeRoundedBox(L.shedW, L.parapetH, 0.11, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matParapet));
    parapetWall.position.set(0, L.deckTopY + L.parapetH * 0.5 - 0.02, 0.975);
    animGroup.add(parapetWall);

    const parapetCap = markNamedPart(makeMesh('shed_parapet_cap_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.shedW, 0.072, 0.16, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })), matTimber));
    parapetCap.position.set(0, L.parapetTopY + 0.012, 0.975);
    animGroup.add(parapetCap);

    const rearToeBoard = makeMesh('shed_rear_toe_board', makeRoundedBox(L.shedW, 0.28, 0.08, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }), matParapet);
    rearToeBoard.position.set(0, L.deckTopY + 0.12, -1.04);
    animGroup.add(rearToeBoard);

    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.parapetH - 0.06, 0.045, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const batten = makeMesh(`shed_parapet_batten_${sgn > 0 ? 'l' : 'r'}`, battenGeo, matSteel);
        batten.position.set(sgn * 0.88, L.deckTopY + L.parapetH * 0.5 - 0.02, 1.032);
        animGroup.add(batten);
    }
    battenGeo.dispose();

    const signPanelH = Math.min(L.parapetH * 0.72, 0.76);
    const signPanel = markNamedPart(makeMesh('shed_sign_recess_frame', makeRecessedPanel(1.56, signPanelH, 0.06, 0.055, 0.030, 0.008), matSteel));
    signPanel.position.set(0, L.deckTopY + L.parapetH * 0.5 - 0.02, 1.045);
    animGroup.add(signPanel);

    const matSafetySign = makeCanvasDecal('mat_shed_safety_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F7F5EE';
        ctx2d.fillRect(0, 0, w, h);
        const stripeH = Math.round(h * 0.28);
        ctx2d.fillStyle = '#F2B729';
        ctx2d.fillRect(0, 0, w, stripeH);
        ctx2d.fillStyle = '#1E2228';
        for (let sx = -stripeH; sx < w + stripeH; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx + 22 - stripeH, stripeH);
            ctx2d.lineTo(sx - stripeH, stripeH);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#1E2228';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#1E2228';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION · WORK OVERHEAD', w * 0.5, h * 0.54, w - 44);
        ctx2d.fillStyle = '#2C5E44';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PEDESTRIAN WALKWAY', w * 0.5, h * 0.80, w - 44);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.06 });
    mountSurfaceDecal('shed_safety_sign_decal', signPanel, matSafetySign, [1.40, signPanelH * 0.80], {
        face: '+z', insideRecess: true, surfaceOffset: 0.005, parent: animGroup
    });

    const lampHousing = markNamedPart(makeMesh('shed_underdeck_lamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.96, 0.075, 0.18, 0.014, 1, 2.5)), matGalv));
    lampHousing.position.set(0, L.deckBotY - 0.055, -0.05);
    animGroup.add(lampHousing);

    const lampTube = markNamedPart(makeMesh('shed_underdeck_led_tube', makeRoundedBox(0.84, 0.046, 0.11, 0.014, 1, 2.3), matLight, false));
    lampTube.position.set(0, L.deckBotY - 0.095, -0.05);
    animGroup.add(lampTube);

    const guardGeo = makeRoundedBox(0.024, 0.075, 0.16, 0.005, 1, 2.5);
    for (const gx of [-0.34, 0, 0.34]) {
        const gBar = makeMesh(`shed_lamp_guard_${gx === 0 ? 'c' : gx > 0 ? 'l' : 'r'}`, guardGeo, matSteel);
        gBar.position.set(gx, L.deckBotY - 0.095, -0.05);
        animGroup.add(gBar);
    }
    guardGeo.dispose();

    if (L.hasSafetyGear) {
        const railGeo = makeRoundedBox(L.shedW, 0.065, 0.048, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
        const guardRailTop = markNamedPart(makeMesh('shed_curb_guardrail_top', railGeo, matHazard));
        guardRailTop.position.set(0, L.curbH + 0.96, L.postZFront + 0.055);
        const guardRailMid = makeMesh('shed_curb_guardrail_mid', railGeo, matSteel);
        guardRailMid.position.set(0, L.curbH + 0.52, L.postZFront + 0.055);
        animGroup.add(guardRailTop, guardRailMid);
        railGeo.dispose();

        const jBox = markNamedPart(makeMesh('shed_electrical_box', bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.28, 0.14, 0.016, 1, 2.5)), matGalv));
        jBox.position.set(L.postX - 0.10, L.curbH + 1.48, L.postZFront - 0.02);
        animGroup.add(jBox);
        makeStrutBetween('shed_conduit_pipe', [L.postX - 0.10, L.curbH + 1.60, L.postZFront - 0.02], [L.postX - 0.10, L.deckBotY, L.postZFront - 0.02], 0.018, matGalv, { parent: animGroup, embed: 0.02 });

        const coneProfile = [[0, 0], [0.115, 0], [0.105, 0.03], [0.042, 0.44], [0.032, 0.48], [0, 0.48]];
        const coneBodyGeo = makeLatheProfile(coneProfile, 10, null, 35);
        const coneBandGeo = new THREE.CylinderGeometry(0.058, 0.078, 0.11, 10);
        const coneBaseGeo = makeRoundedBox(0.28, 0.042, 0.28, 0.010, 1, 2.5);

        for (const [ci, cx, cz] of [[1, -0.48, 0.56], [2, 0.44, 0.54]]) {
            const yaw = (rand() - 0.5) * 0.35;
            const cBase = makeMesh(`shed_cone_base_${ci}`, coneBaseGeo, matRubber);
            cBase.position.set(cx, L.curbH + 0.015, cz);
            cBase.rotation.y = yaw;
            const cBody = markNamedPart(makeMesh(`shed_traffic_cone_${ci}`, coneBodyGeo, matConeOrange));
            cBody.position.set(cx, L.curbH + 0.032, cz);
            const cStripe = makeMesh(`shed_cone_stripe_${ci}`, coneBandGeo, matConeStripe);
            cStripe.position.set(cx, L.curbH + 0.29, cz);
            animGroup.add(cBase, cBody, cStripe);
        }
        coneBodyGeo.dispose(); coneBandGeo.dispose(); coneBaseGeo.dispose();
    }

    if (L.hasUpperScaffolding) {
        const stanGeo = new THREE.CylinderGeometry(0.028, 0.028, L.upperRailH, 8);
        const stanY = L.parapetTopY + L.upperRailH * 0.5;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sf = markNamedPart(makeMesh(`shed_upper_stanchion_f_${tag}`, stanGeo, matGalv));
            sf.position.set(sgn * L.postX, stanY - 0.02, 0.975);
            const sr = makeMesh(`shed_upper_stanchion_r_${tag}`, stanGeo, matGalv);
            sr.position.set(sgn * L.postX, L.deckTopY + L.upperRailH * 0.5, -1.04);
            animGroup.add(sf, sr);
        }
        stanGeo.dispose();

        const uRailGeo = makeRoundedBox(L.shedW, 0.045, 0.045, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
        for (const [ri, ry] of [[1, L.parapetTopY + L.upperRailH - 0.06], [2, L.parapetTopY + L.upperRailH * 0.48]]) {
            const rf = makeMesh(`shed_upper_rail_f_${ri}`, uRailGeo, matHazard);
            rf.position.set(0, ry, 0.975);
            animGroup.add(rf);
        }
        const rrTop = makeMesh('shed_upper_rail_r_1', uRailGeo, matGalv);
        rrTop.position.set(0, L.deckTopY + L.upperRailH - 0.06, -1.04);
        animGroup.add(rrTop);
        uRailGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('roof_mount', animGroup, [0, L.deckTopY + 0.03, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({ name: 'col_sidewalk_deck', type: 'box', parentNode: animGroup, center: [0, L.curbH * 0.5, 0], halfExtents: [1.0, L.curbH * 0.5, 1.1], layer: 'architecture' });
    addCollider({ name: 'col_shed_canopy_parapet', type: 'box', parentNode: animGroup, center: [0, L.deckBotY + (L.totalH - L.deckBotY) * 0.5, -0.02], halfExtents: [1.0, (L.totalH - L.deckBotY) * 0.5, 1.08], layer: 'architecture' });
    addCollider({ name: 'col_front_columns', type: 'box', parentNode: animGroup, center: [0, L.curbH + L.clearH * 0.5, L.postZFront], halfExtents: [0.96, L.clearH * 0.5, 0.14], layer: 'architecture' });
    addCollider({ name: 'col_rear_columns', type: 'box', parentNode: animGroup, center: [0, L.curbH + L.clearH * 0.5, L.postZRear], halfExtents: [0.96, L.clearH * 0.5, 0.14], layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}