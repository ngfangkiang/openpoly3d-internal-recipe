// Asset: modular_metal_hangar_ramp | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked industrial hangar loading ramp with flat X mating stringers,
// sloped anti-slip tread deck, under-deck steel trusses, recessed rear bays, modular guardrails & beacons.

export const meta = {
    id: 'modular_metal_hangar_ramp',
    name: 'Modular Metal Hangar Ramp',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.0,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['modular_2m_snap', 'walkable_ramp', 'vehicle_loading_ramp'],
    sceneTags: ['hangar', 'ramp', 'metal', 'modular', 'warehouse', 'industrial', 'logistics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'hangar_steel',
            options: ['hangar_steel', 'hazard_yellow', 'orbital_slate']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        rampRise: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.2 },
        treadRibCount: { type: 'integer', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        guardrailStyle: {
            type: 'select',
            group: 'structure',
            default: 'both',
            options: ['both', 'left_only', 'none']
        },
        hasDockBeacons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Standard Hangar Ramp',
            values: {
                colorway: 'hangar_steel',
                accentColor: '',
                rampRise: 1.0,
                treadRibCount: 6,
                guardrailStyle: 'both',
                hasDockBeacons: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Low Bare Tiling Ramp',
            values: {
                colorway: 'hangar_steel',
                accentColor: '',
                rampRise: 0.6,
                treadRibCount: 4,
                guardrailStyle: 'none',
                hasDockBeacons: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'High Hazard Cargo Ramp',
            values: {
                colorway: 'hazard_yellow',
                accentColor: '',
                rampRise: 1.4,
                treadRibCount: 8,
                guardrailStyle: 'both',
                hasDockBeacons: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Night Bay Beacon Ramp',
            values: {
                colorway: 'orbital_slate',
                accentColor: '#FF9E2C',
                rampRise: 1.2,
                treadRibCount: 6,
                guardrailStyle: 'both',
                hasDockBeacons: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Left-Rail Edge Ramp',
            values: {
                colorway: 'hazard_yellow',
                accentColor: '#00E5FF',
                rampRise: 0.8,
                treadRibCount: 8,
                guardrailStyle: 'left_only',
                hasDockBeacons: true,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'modular_hangar_floor_tile',
        'modular_hangar_blast_door',
        'industrial_cargo_pallet_rack',
        'hangar_utility_tug_cart'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hangar_steel', 'hazard_yellow', 'orbital_slate'], 'hangar_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rampRise = clamp(options.rampRise, 0.6, 1.4, 1.0);
    const treadRibCount = clampInt(options.treadRibCount, 4, 8, 6);
    const guardrailStyle = pick(options.guardrailStyle, ['both', 'left_only', 'none'], 'both');
    const hasDockBeacons = options.hasDockBeacons !== undefined ? Boolean(options.hasDockBeacons) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway, accentColor, rampRise, treadRibCount, guardrailStyle, hasDockBeacons, nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hangar_steel: {
            deck: '#6B7480',
            frame: '#3A414A',
            hazard: '#D4A24C',
            hardware: '#B8C4D0',
            rubber: '#262B32',
            beacon: '#FF9E2C'
        },
        hazard_yellow: {
            deck: '#58606B',
            frame: '#323840',
            hazard: '#E5A922',
            hardware: '#C0CCD8',
            rubber: '#23282E',
            beacon: '#FF9E2C'
        },
        orbital_slate: {
            deck: '#546070',
            frame: '#2E3542',
            hazard: '#3B82C4',
            hardware: '#BCC9D8',
            rubber: '#1F242C',
            beacon: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hangar_steel;
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const runZ = 1.72;
    const toeY = 0.055;
    const deltaY = rampRise - toeY;
    const slopeLen = Math.hypot(runZ, deltaY);
    const slopeAngle = Math.atan2(deltaY, runZ);
    const railH = 0.78;

    const L = strictLayout({
        rampW: 2.0,
        rampD: 2.0,
        rampRise,
        toeY,
        runZ,
        slopeLen,
        slopeAngle,
        deckThick: 0.11,
        stringerW: 0.09,
        innerW: 1.82,
        curbW: 0.095,
        curbH: 0.085,
        railH,
        totalH: rampRise + (guardrailStyle !== 'none' ? railH : 0.14),
        zRearLanding: -0.86,
        zFrontTransition: 0.86,
        treadRibCount
    });

    const evalDeckY = (z) => {
        if (z <= L.zRearLanding) return L.rampRise;
        if (z >= L.zFrontTransition) {
            const tToe = Math.max(0, Math.min(1, (1.0 - z) / (1.0 - L.zFrontTransition)));
            return 0.012 + tToe * (L.toeY - 0.012);
        }
        const t = (L.zFrontTransition - z) / L.runZ;
        return L.toeY + t * (L.rampRise - L.toeY);
    };

    const aoRange = [0, L.totalH];
    const matDeck = makeMat('mat_ramp_deck', 'primary_surface', {
        color: pal.deck,
        roughness: 0.56,
        metalness: 0.42,
        hdrMetalness: 0.72,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset,
        aoYRange: aoRange
    });
    const matFrame = makeMat('mat_ramp_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.76,
        metalness: 0.34,
        hdrMetalness: 0.62,
        microTexture: true,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset,
        aoYRange: aoRange
    });
    const matHazard = makeMat('mat_ramp_hazard', 'secondary_trim', {
        color: pal.hazard,
        roughness: 0.46,
        metalness: 0.18,
        hdrMetalness: 0.36,
        weathering: roleProfile.weatheringPreset,
        aoYRange: aoRange
    });
    const matHardware = makeMat('mat_ramp_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoYRange: aoRange
    });
    const matRubber = makeMat('mat_ramp_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: [0, 0.25]
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#D8F2FF',
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.44,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
        color: beaconHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDeckDecal = makeCanvasDecal('mat_deck_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(24, 28, 34, 0.72)';
        ctx.fillRect(16, 18, w - 32, h - 36);
        ctx.strokeStyle = '#E5A922';
        ctx.lineWidth = 8;
        ctx.strokeRect(22, 24, w - 44, h - 48);

        ctx.fillStyle = '#E5A922';
        for (let i = 0; i < 6; i++) {
            const x0 = 40 + i * 74;
            ctx.beginPath();
            ctx.moveTo(x0, 34);
            ctx.lineTo(x0 + 34, 34);
            ctx.lineTo(x0 + 16, 62);
            ctx.lineTo(x0 - 18, 62);
            ctx.closePath();
            ctx.fill();
        }

        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY-04 RAMP', w * 0.5, h * 0.52, w - 80);

        ctx.fillStyle = '#E5A922';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('MAX LOAD 12T  //  KEEP CLEAR', w * 0.5, h * 0.77, w - 90);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08, alphaTest: 0.25 });

    const matRearDecal = makeCanvasDecal('mat_rear_plate_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242932';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // HYD-LOCK', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#DCE4EE';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('2.0M MODULAR DECK', w * 0.5, h * 0.72, w - 48);
    }, { width: 384, height: 160, roughness: 0.58, metalness: 0.12, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hangar_steel;
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_ramp_deck) matByName.mat_ramp_deck.color.set(p.deck);
        if (matByName.mat_ramp_frame) matByName.mat_ramp_frame.color.set(p.frame);
        if (matByName.mat_ramp_hazard) matByName.mat_ramp_hazard.color.set(p.hazard);
        if (matByName.mat_ramp_hardware) matByName.mat_ramp_hardware.color.set(p.hardware);
        if (matByName.mat_beacon_core) {
            matByName.mat_beacon_core.color.set(bHex);
            setDayEmissive(matByName.mat_beacon_core, bHex, 0.28);
            setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
        }
    });

    // 1. Flat-faced outer side stringers locked strictly to x = +/-1.000m (zero V-groove seam)
    const stringerPts = [
        [-1.0, L.rampRise],
        [L.zRearLanding, L.rampRise],
        [L.zFrontTransition, L.toeY],
        [1.0, 0.016],
        [1.0, 0.0],
        [0.62, 0.0],
        [0.62, 0.08],
        [-0.78, Math.max(0.14, L.rampRise - 0.22)],
        [-0.78, 0.0],
        [-1.0, 0.0]
    ];
    const stringerGeo = makeBeveledExtrude(stringerPts, L.stringerW, 0, {
        axis: 'x',
        cornerRadius: 0.006,
        cornerSegments: 2
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stringer = markNamedPart(makeMesh(`ramp_stringer_${tag}`, stringerGeo, matFrame));
        stringer.position.set(sgn * (L.rampW * 0.5 - L.stringerW * 0.5), 0, 0);
        animGroup.add(stringer);
    }
    stringerGeo.dispose();

    // 2. Primary sloped deck slab, rear top landing plate, and front tapered approach lip
    const deckMidY = (L.rampRise + L.toeY) * 0.5 - L.deckThick * 0.5 * Math.cos(L.slopeAngle) - 0.008;
    const deckMidZ = (L.zRearLanding + L.zFrontTransition) * 0.5 - L.deckThick * 0.5 * Math.sin(L.slopeAngle);
    const deckCore = markNamedPart(makeMesh(
        'ramp_deck_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.deckThick, L.slopeLen + 0.04, 0.012, 2, 2.5)),
        matDeck
    ));
    deckCore.position.set(0, deckMidY, deckMidZ);
    deckCore.rotation.x = L.slopeAngle;
    animGroup.add(deckCore);

    const topLanding = markNamedPart(makeMesh(
        'ramp_top_landing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.deckThick, 0.16, 0.010, 1, 2.6)),
        matDeck
    ));
    topLanding.position.set(0, L.rampRise - L.deckThick * 0.5 - 0.004, -0.92);
    animGroup.add(topLanding);

    const frontLipPts = [
        [L.zFrontTransition - 0.02, L.toeY - 0.004],
        [1.0, 0.016],
        [1.0, 0.0],
        [L.zFrontTransition - 0.02, 0.0]
    ];
    const frontLipGeo = makeBeveledExtrude(frontLipPts, L.innerW - 0.012, 0.006, {
        axis: 'x',
        cornerRadius: 0.005,
        cornerSegments: 2
    });
    const frontLip = markNamedPart(makeMesh('ramp_front_lip', frontLipGeo, matHazard));
    frontLip.position.set(0, 0, 0);
    animGroup.add(frontLip);
    frontLipGeo.dispose();

    // 3. Anti-slip deck traction ribs (driven by treadRibCount structure knob)
    const ribLenX = L.innerW - L.curbW * 2 - 0.12;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribLenX, 0.018, 0.036, 0.005, 1, 2.8));
    for (let i = 0; i < L.treadRibCount; i++) {
        const u = (i + 0.5) / L.treadRibCount;
        const zRib = L.zRearLanding + 0.12 + u * (L.runZ - 0.24);
        const yRib = evalDeckY(zRib) + 0.002;
        const rib = makeMesh(`deck_tread_rib_${i + 1}`, ribGeo, matHardware);
        rib.position.set(0, yRib, zRib);
        rib.rotation.x = L.slopeAngle;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Center recessed cable/drainage spine strip on deck
    const centerStrip = markNamedPart(makeMesh(
        'deck_center_spine',
        makeRoundedBox(0.22, 0.024, L.slopeLen - 0.10, 0.006, 1, 2.6),
        matFrame
    ));
    centerStrip.position.set(0, deckMidY + L.deckThick * 0.5 - 0.002, deckMidZ);
    centerStrip.rotation.x = L.slopeAngle;
    animGroup.add(centerStrip);

    // 4. Side wheel-stop hazard curbs + chunky bolts (strictly inset inside |x| <= 0.985m)
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.curbW, L.curbH, L.slopeLen - 0.02, 0.012, 2, 2.5));
    const rBolt = 0.016;
    const boltGeo = makeLatheProfile([[0, 0], [rBolt, 0], [rBolt, 0.014], [rBolt * 0.72, 0.020], [0, 0.020]], 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const curbX = sgn * (L.innerW * 0.5 - L.curbW * 0.5 - 0.006);
        const curb = markNamedPart(makeMesh(`ramp_side_curb_${tag}`, curbGeo, matHazard));
        curb.position.set(curbX, deckMidY + L.deckThick * 0.5 + L.curbH * 0.5 - 0.012, deckMidZ);
        curb.rotation.x = L.slopeAngle;
        animGroup.add(curb);

        for (let bi = 0; bi < 3; bi++) {
            const zB = -0.62 + bi * 0.62;
            const yB = evalDeckY(zB) + L.curbH - 0.018;
            const bolt = makeMesh(`curb_bolt_${tag}_${bi + 1}`, boltGeo, matHardware);
            bolt.position.set(curbX, yB, zB);
            bolt.rotation.x = L.slopeAngle;
            animGroup.add(bolt);
        }
    }
    curbGeo.dispose();
    boltGeo.dispose();

    // 5. Under-deck steel trusses, ground base runners, rubber pads & rear bulkhead (back_34 polish)
    const runnerGeo = makeRoundedBox(0.11, 0.065, 1.72, 0.010, 1, 2.6);
    const padGeo = makeRoundedBox(0.14, 0.024, 0.24, 0.006, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * 0.48;
        const runner = markNamedPart(makeMesh(`under_base_runner_${tag}`, runnerGeo, matFrame));
        runner.position.set(gx, 0.0325, -0.06);
        animGroup.add(runner);

        for (const [pi, pz] of [[1, -0.78], [2, 0.68]]) {
            const pad = makeMesh(`rubber_floor_pad_${tag}_${pi}`, padGeo, matRubber);
            pad.position.set(gx, 0.012, pz);
            animGroup.add(pad);
        }

        // Under-deck diagonal truss braces
        const pBotA = [gx, 0.05, 0.36];
        const pTopA = [gx, evalDeckY(-0.18) - L.deckThick * 0.7, -0.18];
        makeStrutBetween(`under_truss_front_${tag}`, pBotA, pTopA, [0.028, 0.028], matFrame, {
            embed: 0.02, radialSeg: 8, parent: animGroup
        });

        const pBotB = [gx, 0.05, -0.18];
        const pTopB = [gx, evalDeckY(-0.76) - L.deckThick * 0.7, -0.76];
        makeStrutBetween(`under_truss_rear_${tag}`, pBotB, pTopB, [0.032, 0.032], matFrame, {
            embed: 0.02, radialSeg: 8, parent: animGroup
        });

        const pVertBot = [gx, 0.04, -0.44];
        const pVertTop = [gx, evalDeckY(-0.44) - L.deckThick * 0.7, -0.44];
        makeStrutBetween(`under_stanchion_${tag}`, pVertBot, pVertTop, [0.034, 0.034], matHardware, {
            embed: 0.02, radialSeg: 8, parent: animGroup
        });
    }
    runnerGeo.dispose();
    padGeo.dispose();

    // Transverse cross-beam under mid-span
    const crossBeam = markNamedPart(makeMesh(
        'under_cross_beam',
        makeRoundedBox(L.innerW - 0.02, 0.075, 0.085, 0.010, 1, 2.6),
        matFrame
    ));
    crossBeam.position.set(0, Math.max(0.16, evalDeckY(-0.44) - L.deckThick - 0.05), -0.44);
    animGroup.add(crossBeam);

    // Rear heavy bulkhead wall with recessed maintenance bays (back_34 focal detail)
    const rearBulkH = Math.max(0.36, L.rampRise - L.deckThick + 0.01);
    const rearBulkhead = markNamedPart(makeMesh(
        'rear_bulkhead_plate',
        makeRoundedBox(L.innerW, rearBulkH, 0.14, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matFrame
    ));
    rearBulkhead.position.set(0, rearBulkH * 0.5, -0.92);
    animGroup.add(rearBulkhead);

    const bayH = Math.max(0.22, rearBulkH - 0.14);
    const bayGeo = makeRecessedPanel(0.54, bayH, 0.055, 0.042, 0.036, 0.008, { upAxis: '-z' });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bay = markNamedPart(makeMesh(`rear_access_bay_${tag}`, bayGeo, matDeck));
        bay.position.set(sgn * 0.56, rearBulkH * 0.5, -0.975);
        animGroup.add(bay);
    }
    bayGeo.dispose();

    // 6. Modular Side Guardrails (guardrailStyle: 'both' | 'left_only' | 'none')
    const activeRailSides = guardrailStyle === 'both' ? [-1, 1] : guardrailStyle === 'left_only' ? [1] : [];
    if (activeRailSides.length > 0) {
        const rPost = 0.024;
        const postBaseGeo = makeRoundedBox(0.072, 0.026, 0.084, 0.006, 1, 2.6);
        const postGeo = makeRoundedBox(rPost * 2, L.railH, rPost * 2, 0.008, 1, 2.6);
        const postZs = [-0.88, -0.06, 0.72];

        for (const sgn of activeRailSides) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * 0.925;
            const postTops = [];
            const postMids = [];

            for (let pi = 0; pi < postZs.length; pi++) {
                const pz = postZs[pi];
                const pyBase = evalDeckY(pz) + L.curbH - 0.022;
                const basePlate = makeMesh(`guard_base_${tag}_${pi + 1}`, postBaseGeo, matFrame);
                basePlate.position.set(rx, pyBase + 0.006, pz);
                if (pi > 0) basePlate.rotation.x = L.slopeAngle;
                animGroup.add(basePlate);

                const post = markNamedPart(makeMesh(`guard_post_${tag}_${pi + 1}`, postGeo, matFrame));
                post.position.set(rx, pyBase + L.railH * 0.5 - 0.008, pz);
                animGroup.add(post);

                postTops.push([rx, pyBase + L.railH - 0.03, pz]);
                postMids.push([rx, pyBase + L.railH * 0.52, pz]);
            }

            // Top and mid handrails spanning the 3 stanchions
            makeStrutBetween(`guard_top_rail_${tag}`, postTops[0], postTops[2], [0.022, 0.022], matHazard, {
                embed: 0.018, radialSeg: 8, parent: animGroup
            });
            makeStrutBetween(`guard_mid_rail_${tag}`, postMids[0], postMids[2], [0.015, 0.015], matHardware, {
                embed: 0.015, radialSeg: 8, parent: animGroup
            });
        }
        postBaseGeo.dispose();
        postGeo.dispose();
    }

    // 7. Dock Guidance Beacons (hasDockBeacons structure toggle, localized night emissive <= 10%)
    if (hasDockBeacons) {
        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.095, 0.11, 0.012, 2, 2.5));
        const rBeacon = 0.024;
        const coreGeo = makeLatheProfile([[0, 0], [rBeacon, 0], [rBeacon * 0.9, 0.032], [rBeacon * 0.4, 0.044], [0, 0.046]], 10);
        const domeGeo = makeLatheProfile([[0, 0], [rBeacon * 1.32, 0], [rBeacon * 1.24, 0.038], [rBeacon * 0.7, 0.056], [0, 0.062]], 12);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.91;
            const bz = 0.80;
            const by = evalDeckY(bz) + L.curbH - 0.018;

            const housing = markNamedPart(makeMesh(`dock_beacon_housing_${tag}`, housingGeo, matFrame));
            housing.position.set(bx, by + 0.038, bz);
            housing.rotation.x = L.slopeAngle;
            animGroup.add(housing);

            const core = markNamedPart(makeMesh(`dock_beacon_core_${tag}`, coreGeo, matBeacon, false));
            core.position.set(bx, by + 0.078, bz);
            animGroup.add(core);

            const dome = makeMesh(`dock_beacon_lens_${tag}`, domeGeo, matGlass, false);
            dome.position.set(bx, by + 0.076, bz);
            animGroup.add(dome);
        }
        housingGeo.dispose();
        coreGeo.dispose();
        domeGeo.dispose();
    }

    // 8. Surface Decals on unobstructed outer deck & rear bulkhead faces
    mountSurfaceDecal('deck_stencil_decal', deckCore, matDeckDecal, [0.92, 0.46], {
        face: '+y',
        surfaceOffset: 0.005,
        conformToSurface: 'auto',
        offsetUV: [0, 0.0]
    });
    mountSurfaceDecal('rear_plate_decal', rearBulkhead, matRearDecal, [0.46, Math.min(0.20, rearBulkH * 0.45)], {
        face: '-z',
        surfaceOffset: 0.005,
        conformToSurface: 'auto'
    });

    // 9. Standard 2m Modular Snap & Port Sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('entry_port', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('exit_port', animGroup, [0, L.rampRise, -1.0], [0, Math.PI, 0], { accepts: ['prop_small'] });

    // 10. Low-Poly Analytical OBB Colliders (walkable sloped ramp + rear support + active rails)
    addCollider({
        name: 'col_ramp_slope',
        type: 'box',
        parentNode: animGroup,
        center: [0, deckMidY, deckMidZ],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.rampW * 0.5, L.deckThick * 0.5, L.slopeLen * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_ramp_rear_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, rearBulkH * 0.5, -0.74],
        rot: [0, 0, 0],
        halfExtents: [L.rampW * 0.5, rearBulkH * 0.5, 0.26],
        layer: 'architecture'
    });
    for (const sgn of activeRailSides) {
        const tag = sgn > 0 ? 'l' : 'r';
        addCollider({
            name: `col_guardrail_${tag}`,
            type: 'box',
            parentNode: animGroup,
            center: [sgn * 0.925, (L.rampRise + L.toeY) * 0.5 + L.railH * 0.5, -0.06],
            rot: [L.slopeAngle, 0, 0],
            halfExtents: [0.05, L.railH * 0.5, L.slopeLen * 0.48],
            layer: 'architecture'
        });
    }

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