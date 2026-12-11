// Asset: rocket_service_gantry | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16D_world_landmark | Rig: static_diorama | Height: 24–33m

export const meta = {
    id: 'rocket_service_gantry',
    name: 'Rocket Service Gantry',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 8.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon', 'launchpad_gantry'],
    sceneTags: ['space', 'rocket', 'gantry', 'launchpad', 'tower', 'landmark', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_orange', options: ['nasa_orange', 'orbital_white', 'deep_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.12, step: 0.02 },
        tierSegments: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasFloodlights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: {
            label: 'Launchpad 39A Orange',
            values: { colorway: 'nasa_orange', accentColor: '', spireRatio: 1.0, tierSegments: 4, hasFloodlights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Orbital Tower',
            values: { colorway: 'orbital_white', accentColor: '', spireRatio: 0.9, tierSegments: 3, hasFloodlights: false, nightMode: false, scale: 0.92 }
        },
        grand_max: {
            label: 'Heavy Lift Super Gantry',
            values: { colorway: 'nasa_orange', accentColor: '', spireRatio: 1.12, tierSegments: 5, hasFloodlights: true, nightMode: false, scale: 1.04 }
        },
        night_or_state: {
            label: 'Night Launch Countdown',
            values: { colorway: 'deep_slate', accentColor: '#00E5FF', spireRatio: 1.04, tierSegments: 4, hasFloodlights: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Minimalist White Spire',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', spireRatio: 1.08, tierSegments: 5, hasFloodlights: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['orbital_heavy_rocket', 'crawler_transporter_pad', 'mission_control_radar_dome', 'cryogenic_fuel_farm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile, makeGroup,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, wrapRibbonOnSurface, placeOnPlinth,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_orange', 'orbital_white', 'deep_slate'], 'nasa_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireRatio = clamp(options.spireRatio, 0.9, 1.12, 1.0);
    const tierSegments = clampInt(options.tierSegments, 3, 5, 4);
    const hasFloodlights = options.hasFloodlights !== undefined ? Boolean(options.hasFloodlights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.9, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, spireRatio, tierSegments, hasFloodlights, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16D_world_landmark', rigClass: 'static_diorama',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nasa_orange: { gantry: '#D95328', concrete: '#8E949C', darkSteel: '#3A414A', trim: '#B8C4D0', hazard: '#E8A828', glow: '#FF9E2C' },
        orbital_white: { gantry: '#E4E9F0', concrete: '#868D96', darkSteel: '#363E4D', trim: '#9AA8B8', hazard: '#E07A28', glow: '#00E5FF' },
        deep_slate: { gantry: '#3C4654', concrete: '#6A717A', darkSteel: '#242A32', trim: '#B8C4D0', hazard: '#F2B830', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireRatio,
        tierSegments,
        plinthW: 13.8 * S,
        plinthD: 13.0 * S,
        plinthH: 2.0 * S,
        apronH: 0.56 * S,
        pedW: 6.2 * S,
        pedD: 5.4 * S,
        pedH: 1.4 * S,
        towerZ: -2.4 * S,
        launchZ: 2.9 * S,
        towerW: 4.6 * S,
        towerD: 4.2 * S,
        towerH: 19.0 * S * spireRatio,
        craneH: 2.4 * S,
        mastH: 3.4 * S * spireRatio,
        legSize: 0.52 * S,
        rMastBase: 0.34 * S,
        rMastTip: 0.08 * S,
        rTank: 0.88 * S,
        rPipe: 0.14 * S
    });

    const smoothVal = roleProfile ? roleProfile.smoothness : 2.4;
    const matConcrete = makeMat('mat_gantry_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
    });
    const matGantry = makeMat('mat_gantry_frame', 'primary_surface', {
        color: pal.gantry, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.58, microTexture: true, microKind: 'panel_lines'
    });
    const matDarkSteel = makeMat('mat_gantry_dark_steel', 'metal_hardware', {
        color: pal.darkSteel, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matTrim = makeMat('mat_gantry_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHazard = makeMat('mat_gantry_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.08
    });
    const matGlass = makeMat('mat_gantry_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.16, transparent: true, opacity: 0.56, depthWrite: false
    });
    const matGlow = makeMat('mat_gantry_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gantry_frame) matByName.mat_gantry_frame.color.set(p.gantry);
        if (matByName.mat_gantry_concrete) matByName.mat_gantry_concrete.color.set(p.concrete);
        if (matByName.mat_gantry_dark_steel) matByName.mat_gantry_dark_steel.color.set(p.darkSteel);
        if (matByName.mat_gantry_trim) matByName.mat_gantry_trim.color.set(p.trim);
        if (matByName.mat_gantry_hazard) matByName.mat_gantry_hazard.color.set(p.hazard);
        if (matByName.mat_gantry_beacon) {
            matByName.mat_gantry_beacon.color.set(g);
            setDayEmissive(matByName.mat_gantry_beacon, g, 0.35);
            setNightEmissive(matByName.mat_gantry_beacon, g, 1.75);
        }
    });

    // --- 1. Concrete Launchpad Base, Blast Table & Tower Pedestal ---
    const plinthGroup = makeGroup('gantry_plinth_group');
    animGroup.add(plinthGroup);

    const apron = markNamedPart(makeMesh(
        'gantry_base_apron',
        makeRoundedBox(L.plinthW + 1.2 * S, L.apronH, L.plinthD + 1.2 * S, 0.12 * S, 1, smoothVal),
        matDarkSteel
    ));
    apron.position.set(0, L.apronH * 0.5, 0);
    plinthGroup.add(apron);

    const plinth = markNamedPart(makeMesh(
        'gantry_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, smoothVal)),
        matConcrete
    ));
    plinth.position.set(0, L.plinthH * 0.5 + 0.02 * S, 0);
    plinthGroup.add(plinth);

    const padDeckY = L.plinthH + 0.02 * S;

    const launchTable = markNamedPart(makeMesh(
        'gantry_launch_table',
        makeRecessedPanel(5.4 * S, 1.05 * S, 5.2 * S, 0.72 * S, 0.52 * S, 0.08 * S, { upAxis: '+y' }),
        matDarkSteel
    ));
    launchTable.position.set(0, padDeckY + 0.50 * S, L.launchZ);
    plinthGroup.add(launchTable);

    const blastChute = makeMesh(
        'gantry_flame_trench_chute',
        makeRecessedPanel(2.8 * S, 1.15 * S, 0.65 * S, 0.28 * S, 0.42 * S, 0.05 * S, { upAxis: '+z' }),
        matDarkSteel
    );
    blastChute.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.05 * S);
    plinthGroup.add(blastChute);

    const clampGeo = makeRoundedBox(0.54 * S, 1.15 * S, 0.86 * S, 0.07 * S, 1, smoothVal, 0.78);
    const clampCapGeo = makeRoundedBox(0.46 * S, 0.26 * S, 0.56 * S, 0.05 * S, 1, smoothVal);
    for (const [ci, cx, cz, ry] of [
        [1, -1.75 * S, L.launchZ + 1.65 * S, Math.PI * 0.25],
        [2, 1.75 * S, L.launchZ + 1.65 * S, -Math.PI * 0.25],
        [3, -1.75 * S, L.launchZ - 1.65 * S, Math.PI * 0.75],
        [4, 1.75 * S, L.launchZ - 1.65 * S, -Math.PI * 0.75]
    ]) {
        const arm = makeMesh(`gantry_holddown_clamp_${ci}`, clampGeo, matHazard);
        arm.position.set(cx, padDeckY + 1.48 * S, cz);
        arm.rotation.y = ry;
        plinthGroup.add(arm);
        const cap = makeMesh(`gantry_holddown_cap_${ci}`, clampCapGeo, matDarkSteel);
        cap.position.set(cx, padDeckY + 2.08 * S, cz);
        cap.rotation.y = ry;
        plinthGroup.add(cap);
    }
    clampGeo.dispose();
    clampCapGeo.dispose();

    const pedestal = markNamedPart(makeMesh(
        'gantry_tower_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.14 * S, 2, smoothVal, 0.94)),
        matConcrete
    ));
    pedestal.position.set(0, padDeckY + L.pedH * 0.5 - 0.04 * S, L.towerZ);
    plinthGroup.add(pedestal);

    const entryBunker = markNamedPart(makeMesh(
        'gantry_entry_vestibule',
        makeRecessedPanel(2.1 * S, 1.25 * S, 0.58 * S, 0.24 * S, 0.36 * S, 0.05 * S, { upAxis: '+z' }),
        matDarkSteel
    ));
    entryBunker.position.set(0, padDeckY + 0.64 * S, L.towerZ + L.pedD * 0.5 + 0.08 * S);
    plinthGroup.add(entryBunker);

    const rearVent = makeMesh(
        'gantry_pedestal_rear_louver',
        makeRecessedPanel(2.6 * S, 0.92 * S, 0.44 * S, 0.22 * S, 0.28 * S, 0.04 * S, { upAxis: '-z' }),
        matDarkSteel
    );
    rearVent.position.set(0, padDeckY + 0.66 * S, L.towerZ - L.pedD * 0.5 - 0.06 * S);
    plinthGroup.add(rearVent);

    const matPadSign = makeCanvasDecal('mat_gantry_pad_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 16; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, 0);
            ctx2d.lineTo(i * 42 + 22, 0);
            ctx2d.lineTo(i * 42 + 8, 30);
            ctx2d.lineTo(i * 42 - 14, 30);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 34, w - 20, h - 44);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PAD 39A // GANTRY', w * 0.5, h * 0.62, w - 56);
    }, { width: 512, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('gantry_pad_sign_decal', plinth, matPadSign, [3.6 * S, 1.1 * S], {
        face: '+z', offsetUV: [3.8 * S, 0.1 * S], surfaceOffset: 0.022 * S, parent: plinthGroup
    });

    // --- 2. Main Lattice Gantry Tower, Service Decks & Swinging Umbilical Arms ---
    const towerGroup = makeGroup('gantry_tower_group');
    animGroup.add(towerGroup);

    const towerBaseY = padDeckY + L.pedH - 0.06 * S;
    const towerTopY = towerBaseY + L.towerH;
    const halfTW = L.towerW * 0.5;
    const halfTD = L.towerD * 0.5;

    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSize, L.towerH + 0.16 * S, L.legSize, 0.08 * S, 1, smoothVal));
    const footGeo = makeRoundedBox(L.legSize + 0.34 * S, 0.42 * S, L.legSize + 0.34 * S, 0.06 * S, 1, smoothVal);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lx = sx * (halfTW - L.legSize * 0.5);
            const lz = L.towerZ + sz * (halfTD - L.legSize * 0.5);
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`gantry_tower_leg_${tag}`, legGeo, matGantry));
            leg.position.set(lx, towerBaseY + L.towerH * 0.5, lz);
            towerGroup.add(leg);
            const foot = makeMesh(`gantry_leg_flange_${tag}`, footGeo, matDarkSteel);
            foot.position.set(lx, towerBaseY + 0.16 * S, lz);
            towerGroup.add(foot);
        }
    }
    legGeo.dispose();
    footGeo.dispose();

    const bayH = L.towerH / L.tierSegments;
    const deckGeo = makeRoundedBox(L.towerW - 0.24 * S, 0.34 * S, L.towerD - 0.24 * S, 0.06 * S, 1, smoothVal);
    const armGeo = makeRoundedBox(0.76 * S, 0.62 * S, 3.35 * S, 0.08 * S, 1, smoothVal);
    const clampHeadGeo = makeRoundedBox(1.48 * S, 0.78 * S, 0.52 * S, 0.09 * S, 1, smoothVal);
    const armLightGeo = new THREE.SphereGeometry(0.14 * S, 8, 6);

    for (let bi = 0; bi < L.tierSegments; bi++) {
        const yBot = towerBaseY + bi * bayH;
        const yTop = towerBaseY + (bi + 1) * bayH;
        const deckY = yTop - 0.18 * S;

        const deck = markNamedPart(makeMesh(`gantry_service_deck_${bi + 1}`, deckGeo, matDarkSteel));
        deck.position.set(0, deckY, L.towerZ);
        towerGroup.add(deck);

        const xSpan = halfTW - L.legSize * 0.5;
        const zFront = L.towerZ + halfTD - L.legSize * 0.5;
        const zBack = L.towerZ - halfTD + L.legSize * 0.5;
        const zMid = L.towerZ;

        // Back (-Z) X-bracing (offset slightly in Z to prevent coplanar crossing flicker)
        makeStrutBetween(`gantry_brace_back_a_${bi + 1}`, [-xSpan, yBot + 0.22 * S, zBack], [xSpan, yTop - 0.22 * S, zBack], 0.11 * S, matGantry, { embed: 0.05 * S, radialSeg: 6, parent: towerGroup });
        makeStrutBetween(`gantry_brace_back_b_${bi + 1}`, [xSpan, yBot + 0.22 * S, zBack - 0.14 * S], [-xSpan, yTop - 0.22 * S, zBack - 0.14 * S], 0.10 * S, matGantry, { embed: 0.05 * S, radialSeg: 6, parent: towerGroup });

        // Left (+X) & Right (-X) alternating Warren trusses
        const dirSign = bi % 2 === 0 ? 1 : -1;
        makeStrutBetween(`gantry_brace_left_${bi + 1}`, [xSpan, dirSign > 0 ? yBot + 0.22 * S : yTop - 0.22 * S, zBack], [xSpan, dirSign > 0 ? yTop - 0.22 * S : yBot + 0.22 * S, zFront], 0.11 * S, matGantry, { embed: 0.05 * S, radialSeg: 6, parent: towerGroup });
        makeStrutBetween(`gantry_brace_right_${bi + 1}`, [-xSpan, dirSign > 0 ? yTop - 0.22 * S : yBot + 0.22 * S, zBack], [-xSpan, dirSign > 0 ? yBot + 0.22 * S : yTop - 0.22 * S, zFront], 0.11 * S, matGantry, { embed: 0.05 * S, radialSeg: 6, parent: towerGroup });

        // Front (+Z) horizontal header beam
        makeStrutBetween(`gantry_front_beam_${bi + 1}`, [-xSpan, deckY, zFront + 0.08 * S], [xSpan, deckY, zFront + 0.08 * S], 0.13 * S, matTrim, { embed: 0.06 * S, radialSeg: 6, parent: towerGroup });

        // Forward (+Z) Umbilical Service Arm (top tier is enclosed White Room Crew Access Arm)
        const isTopArm = bi === L.tierSegments - 1;
        const armZ = L.towerZ + halfTD + 1.55 * S;
        const armMat = isTopArm ? matTrim : matGantry;
        const armMesh = markNamedPart(makeMesh(`gantry_umbilical_arm_${bi + 1}`, armGeo, armMat));
        armMesh.position.set(isTopArm ? 0 : (bi % 2 === 0 ? 0.42 * S : -0.42 * S), deckY + 0.36 * S, armZ);
        towerGroup.add(armMesh);

        const clampHead = makeMesh(`gantry_arm_clamp_${bi + 1}`, clampHeadGeo, isTopArm ? matHazard : matDarkSteel);
        clampHead.position.set(armMesh.position.x, deckY + 0.36 * S, armZ + 1.72 * S);
        towerGroup.add(clampHead);

        makeStrutBetween(
            `gantry_arm_brace_${bi + 1}`,
            [armMesh.position.x, deckY - 1.15 * S, zFront],
            [armMesh.position.x, deckY + 0.16 * S, armZ + 0.85 * S],
            0.09 * S, matDarkSteel, { embed: 0.05 * S, radialSeg: 6, parent: towerGroup }
        );

        const armBeacon = makeMesh(`gantry_arm_beacon_${bi + 1}`, armLightGeo, matGlow, false);
        armBeacon.position.set(armMesh.position.x, deckY + 0.82 * S, armZ + 1.65 * S);
        towerGroup.add(armBeacon);

        if (isTopArm) {
            const whiteRoom = markNamedPart(makeMesh(
                'gantry_crew_white_room',
                makeRoundedBox(1.55 * S, 1.38 * S, 1.42 * S, 0.10 * S, 1, smoothVal),
                matTrim
            ));
            whiteRoom.position.set(0, deckY + 0.72 * S, armZ + 1.42 * S);
            towerGroup.add(whiteRoom);

            const roomWin = makeMesh(
                'gantry_white_room_window',
                makeRoundedBox(1.62 * S, 0.42 * S, 0.76 * S, 0.04 * S, 1, smoothVal),
                matGlass, false
            );
            roomWin.position.set(0, deckY + 0.88 * S, armZ + 1.42 * S);
            towerGroup.add(roomWin);
        } else {
            const hoseGeo = makeTaperedTube([
                [armMesh.position.x - 0.32 * S, deckY + 0.24 * S, zMid + halfTD * 0.75],
                [armMesh.position.x - 0.56 * S, deckY - 0.45 * S, armZ - 0.1 * S],
                [armMesh.position.x - 0.34 * S, deckY + 0.18 * S, armZ + 1.15 * S]
            ], 0.085 * S, 10, 6);
            towerGroup.add(makeMesh(`gantry_umbilical_hose_${bi + 1}`, hoseGeo, matDarkSteel));
            hoseGeo.dispose();
        }
    }
    deckGeo.dispose();
    armGeo.dispose();
    clampHeadGeo.dispose();
    armLightGeo.dispose();

    // --- 3. Hero Asymmetry: Left (-X) Elevator Shaft & Cryo Risers + Right (+X) Telemetry Pod ---
    const elevX = -(halfTW + 0.88 * S);
    const elevShaft = markNamedPart(makeMesh(
        'gantry_elevator_shaft',
        makeRoundedBox(1.48 * S, L.towerH - 0.4 * S, 1.56 * S, 0.10 * S, 1, smoothVal),
        matDarkSteel
    ));
    elevShaft.position.set(elevX, towerBaseY + L.towerH * 0.5, L.towerZ - 0.35 * S);
    towerGroup.add(elevShaft);

    const elevGlass = makeMesh(
        'gantry_elevator_glazing',
        makeRoundedBox(0.86 * S, L.towerH - 1.4 * S, 1.64 * S, 0.06 * S, 1, smoothVal),
        matGlass, false
    );
    elevGlass.position.set(elevX, towerBaseY + L.towerH * 0.5, L.towerZ - 0.35 * S);
    towerGroup.add(elevGlass);

    const elevLightStrip = makeMesh(
        'gantry_elevator_beacon_strip',
        makeRoundedBox(0.18 * S, L.towerH * 0.65, 0.18 * S, 0.04 * S, 1, smoothVal),
        matGlow, false
    );
    elevLightStrip.position.set(elevX - 0.74 * S, towerBaseY + L.towerH * 0.5, L.towerZ - 0.35 * S);
    towerGroup.add(elevLightStrip);

    // Twin vertical cryogenic propellant pipes on rear-left
    const pipeGeo = makeLatheProfile([
        [0, 0], [L.rPipe, 0], [L.rPipe, L.towerH * 0.92], [0, L.towerH * 0.92]
    ], 8);
    for (const [pi, px] of [[1, -1.25 * S], [2, -0.68 * S]]) {
        const pipe = makeMesh(`gantry_cryo_riser_${pi}`, pipeGeo, matTrim);
        pipe.position.set(px, towerBaseY, L.towerZ - halfTD - 0.32 * S);
        towerGroup.add(pipe);
    }
    pipeGeo.dispose();

    // Right (+X) cantilevered telemetry control pod & radar dish
    const podY = towerBaseY + L.towerH * 0.48;
    const telemetryPod = markNamedPart(makeMesh(
        'gantry_telemetry_pod',
        makeRoundedBox(1.85 * S, 1.95 * S, 2.35 * S, 0.12 * S, 1, smoothVal),
        matTrim
    ));
    telemetryPod.position.set(halfTW + 0.85 * S, podY, L.towerZ);
    towerGroup.add(telemetryPod);

    makeStrutBetween(
        'gantry_telemetry_brace',
        [halfTW - 0.15 * S, podY - 2.2 * S, L.towerZ],
        [halfTW + 1.35 * S, podY - 0.85 * S, L.towerZ],
        0.13 * S, matDarkSteel, { embed: 0.06 * S, radialSeg: 6, parent: towerGroup }
    );

    const dishGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0.04 * S], [0.76 * S, 0.28 * S], [0.80 * S, 0.36 * S], [0.68 * S, 0.36 * S], [0, 0.12 * S]
    ], 12);
    dishGeo.rotateX(Math.PI * 0.38);
    const dish = markNamedPart(makeMesh('gantry_telemetry_dish', dishGeo, matTrim));
    dish.position.set(halfTW + 0.92 * S, podY + 1.32 * S, L.towerZ + 0.15 * S);
    towerGroup.add(dish);
    dishGeo.dispose();

    // Ground-level Cryogenic LOX/LH2 Storage Tanks on rear-left plinth
    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.72, 0.12 * S], [L.rTank, 0.65 * S], [L.rTank, 3.15 * S],
        [L.rTank * 0.72, 3.72 * S], [0, 3.85 * S]
    ], 12);
    for (const [ti, tx, tz] of [[1, -4.8 * S, -3.6 * S], [2, -4.8 * S, -1.1 * S]]) {
        const tank = markNamedPart(makeMesh(`gantry_cryo_tank_${ti}`, tankGeo, matTrim));
        tank.position.set(tx, padDeckY - 0.04 * S, tz);
        plinthGroup.add(tank);
    }
    tankGeo.dispose();

    // --- 4. Overhead Hammerhead Crane House, Jib Boom & Lightning Arrestor Spire ---
    const craneGroup = makeGroup('gantry_crane_group');
    animGroup.add(craneGroup);

    const craneHouse = markNamedPart(makeMesh(
        'gantry_crane_machinery_house',
        bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.65 * S, L.craneH, L.towerD + 0.85 * S, 0.16 * S, 2, smoothVal)),
        matGantry
    ));
    craneHouse.position.set(0, towerTopY + L.craneH * 0.5 - 0.06 * S, L.towerZ);
    craneGroup.add(craneHouse);

    const matCrownSign = makeCanvasDecal('mat_gantry_crown_sign', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hazard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 78px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('LC-39', w * 0.5, h * 0.52, w - 48);
    }, { width: 384, height: 192, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('gantry_crown_id_decal', craneHouse, matCrownSign, [2.6 * S, 1.15 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.022 * S, parent: craneGroup
    });

    const craneRoofY = towerTopY + L.craneH - 0.06 * S;
    const jibBoom = markNamedPart(makeMesh(
        'gantry_payload_jib_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(1.42 * S, 0.96 * S, 6.4 * S, 0.10 * S, 1, smoothVal)),
        matHazard
    ));
    jibBoom.position.set(0, craneRoofY + 0.42 * S, L.towerZ + 2.85 * S);
    craneGroup.add(jibBoom);

    const counterweight = markNamedPart(makeMesh(
        'gantry_crane_counterweight',
        makeRoundedBox(2.45 * S, 1.35 * S, 1.75 * S, 0.12 * S, 1, smoothVal),
        matDarkSteel
    ));
    counterweight.position.set(0, craneRoofY + 0.56 * S, L.towerZ - halfTD - 0.85 * S);
    craneGroup.add(counterweight);

    const hoistBlock = makeMesh(
        'gantry_hoist_trolley_block',
        makeRoundedBox(0.95 * S, 0.72 * S, 0.95 * S, 0.08 * S, 1, smoothVal),
        matDarkSteel
    );
    hoistBlock.position.set(0, craneRoofY - 0.32 * S, L.launchZ - 0.15 * S);
    craneGroup.add(hoistBlock);

    const mastGeo = makeLatheProfile([
        [0, 0], [L.rMastBase, 0], [L.rMastBase * 0.72, L.mastH * 0.45],
        [L.rMastTip * 1.4, L.mastH * 0.88], [L.rMastTip, L.mastH], [0, L.mastH]
    ], 10);
    const mast = markNamedPart(makeMesh('gantry_lightning_mast', mastGeo, matTrim));
    mast.position.set(0, craneRoofY + 0.82 * S, L.towerZ);
    craneGroup.add(mast);
    mastGeo.dispose();

    const mastBaseY = craneRoofY + 0.82 * S;
    const ribbonGeo = wrapRibbonOnSurface(
        (y, t) => L.rMastBase * (1 - 0.72 * t) + 0.06 * S,
        mastBaseY + 0.25 * S,
        mastBaseY + L.mastH - 0.35 * S,
        { turns: 2.0, samples: 24, thickness: 0.07 * S, width: 0.16 * S, embed: 0.02 * S }
    );
    const mastRibbon = makeMesh('gantry_grounding_helix', ribbonGeo, matHazard);
    mastRibbon.position.set(0, 0, L.towerZ);
    craneGroup.add(mastRibbon);
    ribbonGeo.dispose();

    // Tension stay cables from mast collar to jib tip & counterweight
    makeStrutBetween('gantry_jib_stay_fwd', [0, mastBaseY + L.mastH * 0.52, L.towerZ], [0, craneRoofY + 0.85 * S, L.towerZ + 5.6 * S], 0.075 * S, matDarkSteel, { embed: 0.04 * S, radialSeg: 6, parent: craneGroup });
    makeStrutBetween('gantry_jib_stay_aft', [0, mastBaseY + L.mastH * 0.52, L.towerZ], [0, craneRoofY + 1.15 * S, L.towerZ - halfTD - 1.15 * S], 0.075 * S, matDarkSteel, { embed: 0.04 * S, radialSeg: 6, parent: craneGroup });

    const beaconTopY = mastBaseY + L.mastH + 0.22 * S;
    const beacon = markNamedPart(makeMesh('gantry_aviation_beacon', new THREE.SphereGeometry(0.30 * S, 10, 8), matGlow, false));
    beacon.position.set(0, beaconTopY, L.towerZ);
    craneGroup.add(beacon);

    // --- 5. Optional Perimeter Launchpad Floodlight Towers (Structure Knob) ---
    if (hasFloodlights) {
        const postGeo = makeRoundedBox(0.42 * S, 3.6 * S, 0.42 * S, 0.06 * S, 1, smoothVal, 0.78);
        const headGeo = makeRoundedBox(0.95 * S, 0.52 * S, 0.48 * S, 0.06 * S, 1, smoothVal);
        const lensGeo = makeRoundedBox(0.76 * S, 0.34 * S, 0.12 * S, 0.03 * S, 1, smoothVal);
        for (const [fi, fx, fz, yaw] of [
            [1, -0.86, 0.86, Math.PI * 0.25],
            [2, 0.86, 0.86, -Math.PI * 0.25],
            [3, 0.86, -0.84, -Math.PI * 0.75],
            [4, -0.86, -0.84, Math.PI * 0.75]
        ]) {
            const post = makeMesh(`gantry_floodlight_mast_${fi}`, postGeo, matDarkSteel);
            placeOnPlinth(post, plinth, { xRatio: fx, zRatio: fz, margin: 0.35 * S, embed: 0.05 * S });
            plinthGroup.add(post);

            const head = makeMesh(`gantry_floodlight_head_${fi}`, headGeo, matTrim);
            head.position.set(post.position.x, post.position.y + 1.92 * S, post.position.z);
            head.rotation.y = yaw;
            plinthGroup.add(head);

            const lens = makeMesh(`gantry_floodlight_lens_${fi}`, lensGeo, matGlow, false);
            lens.position.set(
                post.position.x + Math.sin(yaw) * 0.24 * S,
                post.position.y + 1.92 * S,
                post.position.z + Math.cos(yaw) * 0.24 * S
            );
            lens.rotation.y = yaw;
            plinthGroup.add(lens);
        }
        postGeo.dispose();
        headGeo.dispose();
        lensGeo.dispose();
    }

    // --- 6. Standard Hardware Sockets & Analytical Colliders ---
    addSocket('front_entry', animGroup, [0, padDeckY, L.towerZ + L.pedD * 0.5 + 0.55 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, beaconTopY + 0.45 * S, L.towerZ], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('thruster_fx', animGroup, [0, padDeckY + 1.05 * S, L.launchZ], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(plinthGroup, { name: 'col_gantry_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerGroup, { name: 'col_gantry_tower', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(craneGroup, { name: 'col_gantry_crane', type: 'box', parentNode: animGroup, layer: 'architecture' });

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