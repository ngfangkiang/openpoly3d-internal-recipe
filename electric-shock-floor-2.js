// Asset: electric_shock_floor | Pack: platformer | OpenPoly3D V1.0 Recipe
// 2.0m modular high-voltage hazard floor tile with recessed busbar grate, corner Tesla pylons, and dynamic electric arcs.
export const meta = {
    id: 'electric_shock_floor',
    name: 'Electric Shock Floor',
    pack: 'platformer',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'hazard_floor', 'electric_trap', 'tiling_floor'],
    sceneTags: ['platformer', 'hazard', 'electric', 'shock', 'floor', 'trap', 'industrial', 'modular'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'cobalt_tesla', 'crimson_overdrive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabThickness: { type: 'number', group: 'proportion', default: 0.26, min: 0.18, max: 0.36, step: 0.02 },
        coilCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 2 },
        hasSafetyGuard: { type: 'boolean', group: 'structure', default: true },
        chargeLevel: { type: 'number', group: 'state', default: 0.6, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Active Shock Grid',
            values: { colorway: 'hazard_amber', accentColor: '', slabThickness: 0.26, coilCount: 4, hasSafetyGuard: true, chargeLevel: 0.6, nightMode: false }
        },
        compact_min: {
            label: 'Slim Unpowered Pad',
            values: { colorway: 'hazard_amber', accentColor: '', slabThickness: 0.18, coilCount: 2, hasSafetyGuard: false, chargeLevel: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Overcharge Deck',
            values: { colorway: 'cobalt_tesla', accentColor: '', slabThickness: 0.36, coilCount: 4, hasSafetyGuard: true, chargeLevel: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Night Surge Hazard',
            values: { colorway: 'cobalt_tesla', accentColor: '#00E5FF', slabThickness: 0.28, coilCount: 4, hasSafetyGuard: false, chargeLevel: 1.0, nightMode: true }
        },
        alt_silhouette: {
            label: 'Crimson Twin-Arc Pad',
            values: { colorway: 'crimson_overdrive', accentColor: '#FF3B6B', slabThickness: 0.22, coilCount: 2, hasSafetyGuard: true, chargeLevel: 0.8, nightMode: false }
        }
    },
    relatedAssets: ['spike_trap_floor', 'laser_barrier_gate', 'conveyor_belt_tile', 'spring_bounce_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeLightningBoltGeo, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'cobalt_tesla', 'crimson_overdrive'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabThickness = clamp(options.slabThickness, 0.18, 0.36, 0.26);
    const coilCount = clampInt(options.coilCount, 2, 4, 4) >= 3 ? 4 : 2;
    const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
    const chargeLevel = clamp(options.chargeLevel, 0.0, 1.0, 0.6);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabThickness, coilCount, hasSafetyGuard, chargeLevel, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hazard_amber: {
            deck: '#434B56',
            rubber: '#2B3038',
            hazard: '#E5A924',
            ceramic: '#DDE5EE',
            steel: '#B2BECB',
            copper: '#C97B3A',
            arc: '#00E5FF'
        },
        cobalt_tesla: {
            deck: '#3A4658',
            rubber: '#252B36',
            hazard: '#2F6FD6',
            ceramic: '#E4EEF8',
            steel: '#B8C6D6',
            copper: '#D4A24C',
            arc: '#00E5FF'
        },
        crimson_overdrive: {
            deck: '#453D46',
            rubber: '#2B262E',
            hazard: '#C93B4B',
            ceramic: '#E8E0DF',
            steel: '#B4BCC6',
            copper: '#C8763C',
            arc: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const arcHex = resolveHex(accentColor, pal.arc);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        slabH: slabThickness,
        rimW: 0.20,
        recessD: 0.068,
        bayW: 1.60,
        coilOffset: 0.835,
        coilH: 0.255,
        rCoilBase: 0.105,
        rFinial: 0.056,
        rHub: 0.22,
        guardH: 0.036,
        guardW: 0.092,
        guardLen: 1.10
    });

    const aoRange = [-L.slabH, L.coilH + 0.04];
    const dayArcIntensity = chargeLevel > 0.05 ? 0.45 + chargeLevel * 0.75 : 0.04;
    const nightArcIntensity = chargeLevel > 0.05 ? 1.15 + chargeLevel * 0.85 : 0.25;

    const matDeck = makeMat('mat_shock_deck', 'primary_surface', {
        color: pal.deck,
        roughness: 0.56,
        metalness: 0.26,
        hdrMetalness: 0.54,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: aoRange
    });
    const matRubber = makeMat('mat_shock_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: aoRange
    });
    const matHazard = makeMat('mat_shock_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.46,
        metalness: 0.08,
        microTexture: true,
        microKind: 'metal',
        aoYRange: aoRange
    });
    const matCeramic = makeMat('mat_shock_ceramic', 'stone_mineral', {
        color: pal.ceramic,
        roughness: 0.38,
        metalness: 0.04,
        clearcoat: 0.32,
        clearcoatRoughness: 0.22,
        aoYRange: aoRange
    });
    const matSteel = makeMat('mat_shock_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        aoYRange: aoRange
    });
    const matCopper = makeMat('mat_shock_copper', 'metal_hardware', {
        color: pal.copper,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoYRange: aoRange
    });
    const matArc = makeMat('mat_shock_arc', 'emissive_core', {
        color: arcHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: arcHex,
        emissiveIntensity: nightMode ? nightArcIntensity : dayArcIntensity,
        dayEmissive: arcHex,
        dayEmissiveIntensity: dayArcIntensity,
        nightEmissive: arcHex,
        nightEmissiveIntensity: nightArcIntensity,
        nightUseAccent: true
    });
    if (chargeLevel > 0.05) {
        registerMaterialEffect(matArc, { pulseHz: 2.8 + chargeLevel * 1.4, pulseAmpRange: [0.65, 1.35] });
    }

    const matHazardDecal = makeCanvasDecal('mat_shock_warning_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252A32';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        const stripeW = 36;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, h);
            ctx.lineTo(sx + stripeW, h);
            ctx.lineTo(sx + stripeW + h * 0.7, 0);
            ctx.lineTo(sx + h * 0.7, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#1D222A';
        ctx.fillRect(w * 0.16, h * 0.14, w * 0.68, h * 0.72);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 4;
        ctx.strokeRect(w * 0.16, h * 0.14, w * 0.68, h * 0.72);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HIGH VOLTAGE', w * 0.5, h * 0.52, w * 0.60);
    }, {
        width: 512,
        height: 128,
        roughness: 0.48,
        metalness: 0.05,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const aHex = rHex(applied.accentColor, p.arc);
        const ch = clamp(applied.chargeLevel, 0.0, 1.0, 0.6);
        const dayI = ch > 0.05 ? 0.45 + ch * 0.75 : 0.04;
        const nightI = ch > 0.05 ? 1.15 + ch * 0.85 : 0.25;
        if (matByName.mat_shock_deck) matByName.mat_shock_deck.color.set(p.deck);
        if (matByName.mat_shock_rubber) matByName.mat_shock_rubber.color.set(p.rubber);
        if (matByName.mat_shock_hazard) matByName.mat_shock_hazard.color.set(p.hazard);
        if (matByName.mat_shock_ceramic) matByName.mat_shock_ceramic.color.set(p.ceramic);
        if (matByName.mat_shock_steel) matByName.mat_shock_steel.color.set(p.steel);
        if (matByName.mat_shock_copper) matByName.mat_shock_copper.color.set(p.copper);
        if (matByName.mat_shock_arc) {
            matByName.mat_shock_arc.color.set(aHex);
            setDayEmissive(matByName.mat_shock_arc, aHex, dayI);
            setNightEmissive(matByName.mat_shock_arc, aHex, nightI);
        }
    });

    const chassisGeo = makeRecessedPanel(L.tileW, L.slabH, L.tileD, L.rimW, L.recessD, 0.010, { upAxis: '+y' });
    const chassisDeck = markNamedPart(makeMesh('floor_chassis_deck', chassisGeo, matDeck));
    chassisDeck.position.set(0, -L.slabH * 0.5, 0);
    animGroup.add(chassisDeck);
    chassisGeo.dispose();

    const bedGeo = makeRoundedBox(L.bayW - 0.06, 0.020, L.bayW - 0.06, 0.006, 1, 2.5);
    const dielectricBed = markNamedPart(makeMesh('inner_dielectric_bed', bedGeo, matRubber));
    dielectricBed.position.set(0, -L.recessD + 0.008, 0);
    animGroup.add(dielectricBed);
    bedGeo.dispose();

    const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.024, L.bayW - 0.14, 0.006, 1, 2.5));
    const saddleGeo = makeRoundedBox(0.084, 0.016, 0.12, 0.005, 1, 2.4);
    const busbarXs = [-0.54, -0.18, 0.18, 0.54];
    for (let i = 0; i < busbarXs.length; i++) {
        const bx = busbarXs[i];
        const bar = makeMesh(`copper_busbar_${i + 1}`, busbarGeo, matCopper);
        bar.position.set(bx, -0.042, 0);
        animGroup.add(bar);

        const saddle = makeMesh(`busbar_insulator_${i + 1}`, saddleGeo, matCeramic);
        saddle.position.set(bx, -0.054, (i % 2 === 0 ? -1 : 1) * 0.42);
        animGroup.add(saddle);
    }
    busbarGeo.dispose();
    saddleGeo.dispose();

    const grateZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.016, L.bayW - 0.02, 0.005, 1, 2.5));
    const grateXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.02, 0.014, 0.036, 0.004, 1, 2.5));
    const grateOffsets = [-0.46, 0.0, 0.46];
    for (let i = 0; i < grateOffsets.length; i++) {
        const gOff = grateOffsets[i];
        const gz = makeMesh(`grate_bar_z_${i + 1}`, grateZGeo, matSteel);
        gz.position.set(gOff, -0.010, 0);
        animGroup.add(gz);

        const gx = makeMesh(`grate_bar_x_${i + 1}`, grateXGeo, matSteel);
        gx.position.set(0, -0.020, gOff);
        animGroup.add(gx);
    }
    grateZGeo.dispose();
    grateXGeo.dispose();

    const hubProfile = [
        [0, -0.032], [L.rHub, -0.032], [L.rHub, 0.004], [L.rHub * 0.82, 0.024],
        [L.rHub * 0.56, 0.024], [L.rHub * 0.48, 0.008], [0, 0.008]
    ];
    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile(hubProfile, 16));
    const centerHub = markNamedPart(makeMesh('center_capacitor_hub', hubGeo, matDeck));
    centerHub.position.set(0, 0, 0);
    animGroup.add(centerHub);
    hubGeo.dispose();

    const hubRingGeo = new THREE.TorusGeometry(L.rHub * 0.72, 0.014, 8, 20);
    const hubRing = markNamedPart(makeMesh('center_capacitor_ring', hubRingGeo, matCopper));
    hubRing.rotation.x = Math.PI * 0.5;
    hubRing.position.set(0, 0.022, 0);
    animGroup.add(hubRing);
    hubRingGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.012, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: chargeLevel > 0.05 ? 18 : 0, spinAxis: 'y' }
    }));
    const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(0.072, 0));
    crystalGeo.scale(1.15, 0.68, 1.15);
    const coreCrystal = markNamedPart(makeMesh('center_core_crystal', crystalGeo, matArc, false));
    coreCrystal.position.set(0, 0.016, 0);
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const coreCollarGeo = new THREE.TorusGeometry(0.088, 0.009, 6, 16);
    const coreCollar = makeMesh('center_core_collar', coreCollarGeo, matSteel);
    coreCollar.rotation.x = Math.PI * 0.5;
    coreCollar.position.set(0, 0.010, 0);
    corePivot.add(coreCollar);
    coreCollarGeo.dispose();

    const corners = [
        { tag: 'fl', x: -L.coilOffset, z: L.coilOffset, active: true },
        { tag: 'fr', x: L.coilOffset, z: L.coilOffset, active: coilCount === 4 },
        { tag: 'bl', x: -L.coilOffset, z: -L.coilOffset, active: coilCount === 4 },
        { tag: 'br', x: L.coilOffset, z: -L.coilOffset, active: true }
    ];

    const pylonBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014], [L.rCoilBase, -0.014], [L.rCoilBase, 0.028],
        [L.rCoilBase * 0.78, 0.058], [0, 0.058]
    ], 12));
    const insulatorGeo = makeLatheProfile([
        [0, 0.048], [0.056, 0.048], [0.074, 0.072], [0.048, 0.094],
        [0.072, 0.118], [0.046, 0.140], [0.068, 0.164], [0.044, 0.186],
        [0.054, 0.205], [0, 0.205]
    ], 14);
    const chokeRingGeo = new THREE.TorusGeometry(0.068, 0.011, 8, 16);
    const coronaGeo = new THREE.TorusGeometry(0.056, 0.008, 6, 14);
    const finialGeo = makeLatheProfile([
        [0, 0.195], [0.036, 0.198], [L.rFinial, 0.228], [L.rFinial * 0.84, 0.254], [0, 0.268]
    ], 14);
    const capPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19, 0.022, 0.19, 0.008, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 6);

    const activeTips = [];
    for (let i = 0; i < corners.length; i++) {
        const c = corners[i];
        const sgnX = c.x > 0 ? 1 : -1;
        const sgnZ = c.z > 0 ? 1 : -1;

        makeStrutBetween(
            `center_spoke_${c.tag}`,
            [sgnX * 0.16, -0.024, sgnZ * 0.16],
            [c.x * 0.82, -0.024, c.z * 0.82],
            [0.022, 0.018],
            matCopper,
            { embed: 0.012, radialSeg: 8, parent: animGroup }
        );

        const cornerBolt = makeMesh(`deck_corner_bolt_${c.tag}`, boltGeo, matSteel);
        cornerBolt.position.set(sgnX * 0.93, 0.004, sgnZ * 0.93);
        animGroup.add(cornerBolt);

        if (c.active) {
            const baseMesh = markNamedPart(makeMesh(`tesla_base_${c.tag}`, pylonBaseGeo, matDeck));
            baseMesh.position.set(c.x, 0, c.z);
            animGroup.add(baseMesh);

            const insMesh = makeMesh(`tesla_insulator_${c.tag}`, insulatorGeo, matCeramic);
            insMesh.position.set(c.x, 0, c.z);
            animGroup.add(insMesh);

            const ringLow = makeMesh(`tesla_choke_low_${c.tag}`, chokeRingGeo, matCopper);
            ringLow.rotation.x = Math.PI * 0.5;
            ringLow.position.set(c.x, 0.088, c.z);
            animGroup.add(ringLow);

            const ringHigh = makeMesh(`tesla_choke_high_${c.tag}`, chokeRingGeo, matCopper);
            ringHigh.rotation.x = Math.PI * 0.5;
            ringHigh.position.set(c.x, 0.154, c.z);
            animGroup.add(ringHigh);

            const corona = makeMesh(`tesla_corona_${c.tag}`, coronaGeo, matArc, false);
            corona.rotation.x = Math.PI * 0.5;
            corona.position.set(c.x, 0.204, c.z);
            animGroup.add(corona);

            const finial = markNamedPart(makeMesh(`tesla_finial_${c.tag}`, finialGeo, matSteel));
            finial.position.set(c.x, 0, c.z);
            animGroup.add(finial);

            activeTips.push({ tag: c.tag, pos: [c.x, 0.232, c.z] });
        } else {
            const cap = markNamedPart(makeMesh(`corner_blank_cap_${c.tag}`, capPlateGeo, matDeck));
            cap.position.set(c.x, 0.006, c.z);
            animGroup.add(cap);
        }
    }
    pylonBaseGeo.dispose();
    insulatorGeo.dispose();
    chokeRingGeo.dispose();
    coronaGeo.dispose();
    finialGeo.dispose();
    capPlateGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.016, 0.135, 0.005, 1, 2.5));
    for (const [tag, zPos, rollDeg] of [['front', 0.895, 0], ['back', -0.895, 180]]) {
        const plate = markNamedPart(makeMesh(`hazard_plate_${tag}`, plateGeo, matDeck));
        plate.position.set(0, 0.004, zPos);
        animGroup.add(plate);
        mountSurfaceDecal(`hazard_decal_${tag}`, plate, matHazardDecal, [0.51, 0.115], {
            face: '+y',
            surfaceOffset: 0.0045,
            rollDeg,
            conformToSurface: 'auto'
        });
    }
    plateGeo.dispose();

    if (hasSafetyGuard) {
        const guardZGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardLen, L.guardH, L.guardW, 0.010, 1, 2.5));
        const guardXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardW, L.guardH, L.guardLen, 0.010, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tagZ = sgn > 0 ? 'front' : 'back';
            const gZ = markNamedPart(makeMesh(`safety_bumper_${tagZ}`, guardZGeo, matHazard));
            gZ.position.set(0, L.guardH * 0.5 - 0.010, sgn * 0.775);
            animGroup.add(gZ);

            const tagX = sgn > 0 ? 'left' : 'right';
            const gX = markNamedPart(makeMesh(`safety_bumper_${tagX}`, guardXGeo, matHazard));
            gX.position.set(sgn * 0.915, L.guardH * 0.5 - 0.010, 0);
            animGroup.add(gX);

            for (const endSgn of [-1, 1]) {
                const bX = makeMesh(`bumper_bolt_${tagX}_${endSgn > 0 ? 'p' : 'n'}`, boltGeo, matSteel);
                bX.position.set(sgn * 0.915, L.guardH - 0.006, endSgn * 0.46);
                animGroup.add(bX);
            }
        }
        guardZGeo.dispose();
        guardXGeo.dispose();

        for (let i = 0; i < corners.length; i++) {
            const c = corners[i];
            const sgnX = c.x > 0 ? 1 : -1;
            const sgnZ = c.z > 0 ? 1 : -1;
            const cablePts = [
                [c.x - sgnX * 0.08, 0.018, c.z - sgnZ * 0.08],
                [c.x - sgnX * 0.12, 0.028, c.z - sgnZ * 0.14],
                [c.x - sgnX * 0.15, -0.016, c.z - sgnZ * 0.18]
            ];
            const cableGeo = makeTaperedTube(cablePts, [0.018, 0.016, 0.018], 8, 8);
            const cable = makeMesh(`corner_conduit_${c.tag}`, cableGeo, matRubber);
            animGroup.add(cable);
            cableGeo.dispose();
        }
    }
    boltGeo.dispose();

    if (chargeLevel > 0.05 && activeTips.length >= 2) {
        const arcRadius = 0.008 + chargeLevel * 0.006;
        const arcBranches = chargeLevel >= 0.8 ? 2 : 1;
        const hubTip = [0, 0.048, 0];

        const diagArcGeo = makeLightningBoltGeo(activeTips[0].pos, activeTips[activeTips.length - 1].pos, {
            segments: 12,
            jaggedness: 0.065,
            radius: arcRadius,
            branches: arcBranches,
            seed: 401,
            vfxFadeEnds: true
        });
        const diagArc = markNamedPart(makeMesh('electric_arc_diag_main', diagArcGeo, matArc, false));
        diagArc.userData.allowFloat = true;
        animGroup.add(diagArc);
        diagArcGeo.dispose();

        if (activeTips.length === 4) {
            const crossArcGeo = makeLightningBoltGeo(activeTips[1].pos, activeTips[2].pos, {
                segments: 12,
                jaggedness: 0.062,
                radius: arcRadius * 0.92,
                branches: arcBranches,
                seed: 509,
                vfxFadeEnds: true
            });
            const crossArc = markNamedPart(makeMesh('electric_arc_diag_cross', crossArcGeo, matArc, false));
            crossArc.userData.allowFloat = true;
            animGroup.add(crossArc);
            crossArcGeo.dispose();
        }

        for (let i = 0; i < activeTips.length; i++) {
            const t = activeTips[i];
            const feedGeo = makeLightningBoltGeo(t.pos, hubTip, {
                segments: 8,
                jaggedness: 0.042,
                radius: arcRadius * 0.78,
                branches: 0,
                seed: 613 + i * 37,
                vfxFadeEnds: true
            });
            const feedArc = makeMesh(`electric_arc_feed_${t.tag}`, feedGeo, matArc, false);
            feedArc.userData.allowFloat = true;
            animGroup.add(feedArc);
            feedGeo.dispose();
        }
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_floor', 'modular_wall'] });
    addSocket('vfx_emitter', animGroup, [0, 0.06, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addCollider({
        name: 'col_floor_slab',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.slabH * 0.5, 0],
        halfExtents: [L.tileW * 0.5, L.slabH * 0.5, L.tileD * 0.5],
        layer: 'architecture'
    });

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