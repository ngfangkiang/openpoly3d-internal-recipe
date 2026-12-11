// Asset: steel_tower_frame | Pack: city_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Tapered Steel Lattice Tower Frame

export const meta = {
    id: 'steel_tower_frame',
    name: 'Steel Tower Frame',
    pack: 'city_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 5.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'steel', 'lattice', 'frame', 'truss', 'landmark', 'city', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'galvanized_steel', options: ['galvanized_steel', 'aviation_red_white', 'industrial_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        tierSegments: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.1, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Galvanized Steel Tower',
            values: { colorway: 'galvanized_steel', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Frame',
            values: { colorway: 'galvanized_steel', accentColor: '', spireRatio: 0.85, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Grand Aviation Spire',
            values: { colorway: 'aviation_red_white', accentColor: '', spireRatio: 1.15, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.1 }
        },
        night_or_state: {
            label: 'Night Beacon Tower',
            values: { colorway: 'aviation_red_white', accentColor: '#FF3B30', spireRatio: 1.05, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Hazard Truss',
            values: { colorway: 'industrial_yellow', accentColor: '#FF9E2C', spireRatio: 0.95, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['industrial_crane_boom', 'substation_transformer_unit', 'highway_gantry_sign', 'water_storage_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, placeOnPlinth, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['galvanized_steel', 'aviation_red_white', 'industrial_yellow'], 'galvanized_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.85, 1.15, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.1, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        galvanized_steel: { steelA: '#B8C4D0', steelB: '#8D9AA8', iron: '#3A414A', concrete: '#7D848D', concreteDark: '#525964', cabinet: '#4A5563', glow: '#FF9E2C' },
        aviation_red_white: { steelA: '#D13B3B', steelB: '#EEF3F8', iron: '#343A42', concrete: '#848A92', concreteDark: '#4F555E', cabinet: '#C93B4B', glow: '#FF3B30' },
        industrial_yellow: { steelA: '#E2A829', steelB: '#48505A', iron: '#2F353D', concrete: '#787E86', concreteDark: '#4B5159', cabinet: '#D49824', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        tierSegments,
        hasFloodlights,
        baseStepW: 9.2 * S,
        baseStepH: 0.36 * S,
        plinthW: 8.2 * S,
        plinthH: 0.72 * S,
        pierW: 1.38 * S,
        pierH: 0.64 * S,
        baseHalfW: 3.05 * S,
        topHalfW: 1.18 * S,
        trussBaseY: 1.62 * S,
        trussH: (17.2 + (tierSegments - 4) * 1.2) * S * spireRatio,
        deckThick: 0.24 * S,
        railH: 1.05 * S,
        mastH: 6.8 * S * spireRatio,
        rLegBase: 0.17 * S,
        rLegTop: 0.11 * S,
        rGirder: 0.105 * S,
        rBrace: 0.068 * S,
        rBeacon: 0.28 * S
    });

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matConcreteDark = makeMat('mat_tower_concrete_dark', 'stone_mineral', {
        color: pal.concreteDark, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSteelA = makeMat('mat_tower_steel_a', 'primary_surface', {
        color: pal.steelA, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matSteelB = makeMat('mat_tower_steel_b', 'secondary_trim', {
        color: pal.steelB, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matCabinet = makeMat('mat_tower_cabinet', 'secondary_trim', {
        color: pal.cabinet, roughness: 0.44, metalness: 0.18, microKind: 'panel_lines'
    });
    const matGlow = makeMat('mat_tower_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.7 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.7, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_steel_a) matByName.mat_tower_steel_a.color.set(p.steelA);
        if (matByName.mat_tower_steel_b) matByName.mat_tower_steel_b.color.set(p.steelB);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.iron);
        if (matByName.mat_tower_cabinet) matByName.mat_tower_cabinet.color.set(p.cabinet);
        if (matByName.mat_tower_beacon) {
            matByName.mat_tower_beacon.color.set(g);
            setDayEmissive(matByName.mat_tower_beacon, g, 0.32);
            setNightEmissive(matByName.mat_tower_beacon, g, 1.7);
        }
    });

    const evalHalfW = (t) => {
        const curve = Math.pow(1 - t, 1.32);
        return L.topHalfW + (L.baseHalfW - L.topHalfW) * curve;
    };

    const baseStep = markNamedPart(makeMesh('tower_base_step', makeRoundedBox(L.baseStepW, L.baseStepH, L.baseStepW, 0.10 * S, 2, 2.5), matConcreteDark));
    baseStep.position.set(0, L.baseStepH * 0.5, 0);
    animGroup.add(baseStep);

    const plinthY = L.baseStepH - 0.02 * S;
    const plinth = markNamedPart(makeMesh('tower_plinth_pad', makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.12 * S, 2, 2.5), matConcrete));
    plinth.position.set(0, plinthY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    const plinthTopY = plinthY + L.plinthH;

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.08 * S, 2, 2.4, 0.86));
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW * 0.78, 0.14 * S, L.pierW * 0.78, 0.03 * S, 1, 2.5));
    const boltGeo = new THREE.CylinderGeometry(0.055 * S, 0.055 * S, 0.10 * S, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * L.baseHalfW;
            const pz = sz * L.baseHalfW;
            const pier = makeMesh(`tower_footing_pier_${tag}`, pierGeo, matConcreteDark);
            pier.position.set(px, plinthTopY + L.pierH * 0.5 - 0.04 * S, pz);
            animGroup.add(pier);

            const plate = makeMesh(`tower_baseplate_${tag}`, plateGeo, matIron);
            plate.position.set(px, plinthTopY + L.pierH + 0.01 * S, pz);
            animGroup.add(plate);

            for (const bx of [-1, 1]) {
                for (const bz of [-1, 1]) {
                    const bolt = makeMesh(`tower_anchor_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'c' : 'd'}`, boltGeo, matSteelA);
                    bolt.position.set(px + bx * L.pierW * 0.27, plinthTopY + L.pierH + 0.09 * S, pz + bz * L.pierW * 0.27);
                    animGroup.add(bolt);
                }
            }
        }
    }
    pierGeo.dispose(); plateGeo.dispose(); boltGeo.dispose();

    const controlBox = markNamedPart(makeMesh('tower_control_station', makeRecessedPanel(2.35 * S, 2.15 * S, 1.48 * S, 0.22 * S, 0.34 * S, 0.04 * S), matCabinet));
    controlBox.position.set(0, plinthTopY + 1.04 * S, 1.35 * S);
    animGroup.add(controlBox);

    const controlRoof = makeMesh('tower_control_roof', makeRoundedBox(2.58 * S, 0.16 * S, 1.72 * S, 0.04 * S, 1, 2.5), matIron);
    controlRoof.position.set(0, plinthTopY + 2.16 * S, 1.35 * S);
    animGroup.add(controlRoof);

    const matPlacard = makeCanvasDecal('mat_tower_placard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 20, 0);
            ctx2d.lineTo(sx - 8, 36);
            ctx2d.lineTo(sx - 28, 36);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h - 36);
            ctx2d.lineTo(sx + 20, h - 36);
            ctx2d.lineTo(sx - 8, h);
            ctx2d.lineTo(sx - 28, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 42, w - 28, h - 84);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STEEL TOWER 04', w * 0.5, h * 0.44, w - 64);
        ctx2d.fillStyle = '#E6A82E';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('STRUCTURAL FRAME · HIGH VOLTAGE', w * 0.5, h * 0.66, w - 64);
    }, { width: 512, height: 224, roughness: 0.36, metalness: 0.16, dayEmissive: '#000000', dayEmissiveIntensity: 0, nightEmissive: glowHex, nightEmissiveIntensity: 0.35 });
    mountSurfaceDecal('tower_id_placard', controlBox, matPlacard, [1.58 * S, 0.68 * S], {
        face: '+z', offsetUV: [0, 0.24 * S], surfaceOffset: 0.018 * S, insideRecess: true, recessDepth: 0.34 * S, parent: animGroup
    });

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.42 * S, 0.46 * S, 0.05 * S, 1, 2.5));
    const midDeckTier = Math.max(1, Math.floor(L.tierSegments * 0.5));
    let midDeckY = L.trussBaseY + L.trussH * 0.5;
    let midDeckHalfW = evalHalfW(0.5);

    for (let ti = 0; ti < L.tierSegments; ti++) {
        const t0 = ti / L.tierSegments;
        const t1 = (ti + 1) / L.tierSegments;
        const y0 = L.trussBaseY + t0 * L.trussH;
        const y1 = L.trussBaseY + t1 * L.trussH;
        const hw0 = evalHalfW(t0);
        const hw1 = evalHalfW(t1);
        const tierMat = (ti % 2 === 0) ? matSteelA : matSteelB;
        const rBot = L.rLegBase + (L.rLegTop - L.rLegBase) * t0;
        const rTop = L.rLegBase + (L.rLegTop - L.rLegBase) * t1;

        if (ti === midDeckTier) {
            midDeckY = y0;
            midDeckHalfW = hw0;
        }

        const corners0 = [
            [-hw0, y0, hw0], [hw0, y0, hw0],
            [hw0, y0, -hw0], [-hw0, y0, -hw0]
        ];
        const corners1 = [
            [-hw1, y1, hw1], [hw1, y1, hw1],
            [hw1, y1, -hw1], [-hw1, y1, -hw1]
        ];

        for (let ci = 0; ci < 4; ci++) {
            const p0 = corners0[ci];
            const p1 = corners1[ci];
            const leg = makeStrutBetween(`tower_leg_t${ti + 1}_c${ci + 1}`, p0, p1, [rBot, rTop], tierMat, {
                radialSeg: 6, embed: 0.06 * S, parent: animGroup
            });
            if (ti === 0 && ci === 0) markNamedPart(leg);

            const gus = makeMesh(`tower_gusset_t${ti + 1}_c${ci + 1}`, gussetGeo, matIron);
            gus.position.set(p1[0], p1[1], p1[2]);
            animGroup.add(gus);

            const next = (ci + 1) % 4;
            const gA = corners1[ci];
            const gB = corners1[next];
            makeStrutBetween(`tower_girder_t${ti + 1}_f${ci + 1}`, gA, gB, L.rGirder, tierMat, {
                radialSeg: 6, embed: 0.04 * S, parent: animGroup
            });

            const b0A = corners0[ci];
            const b0B = corners0[next];
            const b1A = corners1[ci];
            const b1B = corners1[next];
            const nx = (ci === 1) ? 1 : (ci === 3) ? -1 : 0;
            const nz = (ci === 0) ? 1 : (ci === 2) ? -1 : 0;
            const sep = 0.026 * S;
            makeStrutBetween(
                `tower_xbrace_a_t${ti + 1}_f${ci + 1}`,
                [b0A[0] + nx * sep, b0A[1], b0A[2] + nz * sep],
                [b1B[0] + nx * sep, b1B[1], b1B[2] + nz * sep],
                L.rBrace, tierMat, { radialSeg: 6, embed: 0.04 * S, parent: animGroup }
            );
            makeStrutBetween(
                `tower_xbrace_b_t${ti + 1}_f${ci + 1}`,
                [b0B[0] - nx * sep, b0B[1], b0B[2] - nz * sep],
                [b1A[0] - nx * sep, b1A[1], b1A[2] - nz * sep],
                L.rBrace, tierMat, { radialSeg: 6, embed: 0.04 * S, parent: animGroup }
            );
        }
    }
    gussetGeo.dispose();

    const addDeckWithRails = (prefix, deckY, halfW) => {
        const deckW = halfW * 2 + 0.62 * S;
        const deck = markNamedPart(makeMesh(`${prefix}_deck`, bakeConvexEdgeHighlight(makeRoundedBox(deckW, L.deckThick, deckW, 0.05 * S, 1, 2.5)), matIron));
        deck.position.set(0, deckY + L.deckThick * 0.5, 0);
        animGroup.add(deck);

        const railHalf = deckW * 0.5 - 0.12 * S;
        const postTopY = deckY + L.deckThick + L.railH;
        const postCorners = [
            [-railHalf, railHalf], [railHalf, railHalf],
            [railHalf, -railHalf], [-railHalf, -railHalf]
        ];
        for (let i = 0; i < 4; i++) {
            const [cx, cz] = postCorners[i];
            const [nx, nz] = postCorners[(i + 1) % 4];
            makeStrutBetween(`${prefix}_rail_post_${i + 1}`, [cx, deckY + L.deckThick - 0.04 * S, cz], [cx, postTopY, cz], 0.042 * S, matSteelA, {
                radialSeg: 6, embed: 0.03 * S, parent: animGroup
            });
            makeStrutBetween(`${prefix}_rail_top_${i + 1}`, [cx, postTopY - 0.04 * S, cz], [nx, postTopY - 0.04 * S, nz], 0.036 * S, matSteelA, {
                radialSeg: 6, embed: 0.03 * S, parent: animGroup
            });
            makeStrutBetween(`${prefix}_rail_mid_${i + 1}`, [cx, deckY + L.deckThick + L.railH * 0.52, cz], [nx, deckY + L.deckThick + L.railH * 0.52, nz], 0.028 * S, matSteelB, {
                radialSeg: 6, embed: 0.03 * S, parent: animGroup
            });
        }
        return deckY + L.deckThick;
    };

    addDeckWithRails('tower_mid_gallery', midDeckY, midDeckHalfW);

    const trussTopY = L.trussBaseY + L.trussH;
    const crownDeckTopY = addDeckWithRails('tower_crown_platform', trussTopY, L.topHalfW);

    const crownCabinet = makeMesh('tower_crown_junction_box', makeRecessedPanel(0.92 * S, 1.05 * S, 0.68 * S, 0.09 * S, 0.14 * S, 0.025 * S), matCabinet);
    crownCabinet.position.set(-L.topHalfW * 0.42, crownDeckTopY + 0.50 * S, -L.topHalfW * 0.36);
    animGroup.add(crownCabinet);

    const ladderX0 = L.baseHalfW + 0.24 * S;
    const ladderX1 = L.topHalfW + 0.24 * S;
    const ladderZGap = 0.26 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `tower_ladder_rail_${sgn > 0 ? 'f' : 'b'}`,
            [ladderX0, plinthTopY - 0.04 * S, sgn * ladderZGap],
            [ladderX1, crownDeckTopY + 0.85 * S, sgn * ladderZGap],
            0.032 * S, matIron, { radialSeg: 6, embed: 0.04 * S, parent: animGroup }
        );
    }
    const rungCount = 14;
    for (let ri = 0; ri < rungCount; ri++) {
        const u = (ri + 0.5) / rungCount;
        const rx = ladderX0 + (ladderX1 - ladderX0) * u;
        const ry = plinthTopY + (crownDeckTopY - plinthTopY) * u;
        makeStrutBetween(
            `tower_ladder_rung_${ri + 1}`,
            [rx, ry, -ladderZGap],
            [rx, ry, ladderZGap],
            0.022 * S, matSteelA, { radialSeg: 6, embed: 0.03 * S, parent: animGroup }
        );
    }
    const hoopGeo = new THREE.TorusGeometry(0.38 * S, 0.026 * S, 6, 12, Math.PI);
    for (let hi = 1; hi <= 5; hi++) {
        const u = hi / 6;
        const hx = ladderX0 + (ladderX1 - ladderX0) * u + 0.14 * S;
        const hy = plinthTopY + (crownDeckTopY - plinthTopY) * u;
        const hoop = makeMesh(`tower_ladder_cage_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(hx, hy, 0);
        hoop.rotation.set(Math.PI * 0.5, 0, -Math.PI * 0.5);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const conduitX0 = -(L.baseHalfW - 0.12 * S);
    const conduitX1 = -(L.topHalfW - 0.10 * S);
    makeStrutBetween(
        'tower_cable_conduit_riser',
        [conduitX0, plinthTopY - 0.04 * S, -0.32 * S],
        [conduitX1, crownDeckTopY + 0.35 * S, -0.32 * S],
        0.075 * S, matIron, { radialSeg: 8, embed: 0.05 * S, parent: animGroup }
    );

    const mastPts = [
        [0, 0],
        [0.42 * S, 0],
        [0.36 * S, 0.35 * S],
        [0.24 * S, L.mastH * 0.36],
        [0.16 * S, L.mastH * 0.72],
        [0.09 * S, L.mastH],
        [0, L.mastH]
    ];
    const mastGeo = bakeConvexEdgeHighlight(makeLatheProfile(mastPts, 12));
    const mast = markNamedPart(makeMesh('tower_antenna_spire_mast', mastGeo, matSteelA));
    mast.position.set(0, crownDeckTopY - 0.04 * S, 0);
    animGroup.add(mast);
    mastGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.46 * S, 0.22 * S], [0, 0.22 * S]
    ], 12);
    for (let ci = 0; ci < 2; ci++) {
        const cy = crownDeckTopY + L.mastH * (0.28 + ci * 0.32);
        const collar = makeMesh(`tower_mast_collar_${ci + 1}`, collarGeo, matIron);
        collar.position.set(0, cy, 0);
        collar.scale.set(1 - ci * 0.22, 1, 1 - ci * 0.22);
        animGroup.add(collar);
    }
    collarGeo.dispose();

    for (let di = 0; di < 2; di++) {
        const dy = crownDeckTopY + L.mastH * (0.68 + di * 0.16);
        const span = (1.35 - di * 0.35) * S;
        makeStrutBetween(`tower_dipole_x_${di + 1}`, [-span, dy, 0], [span, dy, 0], 0.036 * S, matSteelB, {
            radialSeg: 6, embed: 0.02 * S, parent: animGroup
        });
        makeStrutBetween(`tower_dipole_z_${di + 1}`, [0, dy, -span * 0.75], [0, dy, span * 0.75], 0.032 * S, matSteelB, {
            radialSeg: 6, embed: 0.02 * S, parent: animGroup
        });
    }

    const beaconY = crownDeckTopY + L.mastH + L.rBeacon * 0.65;
    const beaconCage = makeMesh('tower_beacon_collar', makeRoundedBox(0.46 * S, 0.22 * S, 0.46 * S, 0.05 * S, 1, 2.5), matIron);
    beaconCage.position.set(0, crownDeckTopY + L.mastH - 0.04 * S, 0);
    const beacon = markNamedPart(makeMesh('tower_aviation_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false));
    beacon.position.set(0, beaconY, 0);
    animGroup.add(beaconCage, beacon);

    if (L.hasFloodlights) {
        const lampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.88 * S, 0.50 * S, 0.06 * S, 1, 2.5));
        const lensGeo = new THREE.SphereGeometry(0.18 * S, 8, 6);
        for (const [fx, fz] of [[-0.84, 0.84], [0.84, 0.84], [-0.84, -0.84], [0.84, -0.84]]) {
            const tag = `${fx > 0 ? 'l' : 'r'}_${fz > 0 ? 'f' : 'b'}`;
            const lampPost = makeMesh(`tower_floodlight_post_${tag}`, lampGeo, matIron);
            placeOnPlinth(lampPost, plinth, { xRatio: fx, zRatio: fz, margin: 0.28 * S, embed: 0.04 * S });
            animGroup.add(lampPost);
            const lens = makeMesh(`tower_floodlight_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(lampPost.position.x, lampPost.position.y + 0.50 * S, lampPost.position.z);
            animGroup.add(lens);
        }
        lampGeo.dispose(); lensGeo.dispose();

        const dishPts = [
            [0, 0], [0.16 * S, 0.04 * S], [0.42 * S, 0.16 * S],
            [0.64 * S, 0.34 * S], [0.60 * S, 0.38 * S], [0.36 * S, 0.20 * S],
            [0.12 * S, 0.10 * S], [0, 0.08 * S]
        ];
        const dishGeo = makeLatheProfile(dishPts, 14);
        const dishSpecs = [
            { tag: 'upper_l', y: crownDeckTopY + L.mastH * 0.44, dirX: 1, dirZ: 0.45 },
            { tag: 'lower_r', y: crownDeckTopY + L.mastH * 0.22, dirX: -1, dirZ: 0.62 }
        ];
        for (const ds of dishSpecs) {
            const armEnd = [ds.dirX * 0.72 * S, ds.y, ds.dirZ * 0.48 * S];
            makeStrutBetween(`tower_dish_mount_${ds.tag}`, [0, ds.y, 0], armEnd, 0.055 * S, matIron, {
                radialSeg: 6, embed: 0.05 * S, parent: animGroup
            });
            const dish = makeMesh(`tower_relay_dish_${ds.tag}`, dishGeo, matSteelB);
            dish.position.set(armEnd[0], armEnd[1], armEnd[2]);
            dish.rotation.set(Math.PI * 0.5, 0, -Math.atan2(ds.dirX, ds.dirZ));
            animGroup.add(dish);
        }
        dishGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, plinthTopY, L.plinthW * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, beaconY + L.rBeacon + 0.15 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [L.topHalfW * 0.45, crownDeckTopY, L.topHalfW * 0.45], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_tower_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, plinthTopY * 0.5, 0],
        halfExtents: [L.baseStepW * 0.5, plinthTopY * 0.5, L.baseStepW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_lower_frame',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.trussBaseY + L.trussH * 0.25, 0],
        halfExtents: [L.baseHalfW + 0.25 * S, L.trussH * 0.25, L.baseHalfW + 0.25 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_upper_frame',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.trussBaseY + L.trussH * 0.75, 0],
        halfExtents: [midDeckHalfW + 0.35 * S, L.trussH * 0.25 + L.deckThick, midDeckHalfW + 0.35 * S],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, crownDeckTopY + L.mastH * 0.5, 0],
        halfExtents: [1.15 * S, L.mastH * 0.5 + L.rBeacon, 1.15 * S],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}