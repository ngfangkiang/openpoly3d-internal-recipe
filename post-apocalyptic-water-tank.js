// Asset: post_apocalyptic_water_tank | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Vinyl-chibi wasteland elevated water cistern on battered steel stilts with patchwork plating, pump manifold, and optional catwalk/wind-beacon.

export const meta = {
    id: 'post_apocalyptic_water_tank',
    name: 'Post-Apocalyptic Water Tank',
    pack: 'post_apocalyptic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['water_tank', 'water_tower', 'post_apocalyptic', 'wasteland', 'scavenger', 'structure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_oxide', options: ['rust_oxide', 'desert_scrap', 'toxic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.0, max: 3.4, step: 0.2 },
        hasCatwalkAndTurbine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rust Oxide Cistern', values: { colorway: 'rust_oxide', accentColor: '', towerHeight: 2.6, hasCatwalkAndTurbine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Outpost Tank', values: { colorway: 'desert_scrap', accentColor: '', towerHeight: 2.0, hasCatwalkAndTurbine: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Citadel Water Tower', values: { colorway: 'rust_oxide', accentColor: '', towerHeight: 3.4, hasCatwalkAndTurbine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Cistern', values: { colorway: 'toxic_cobalt', accentColor: '#00E5FF', towerHeight: 2.8, hasCatwalkAndTurbine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Stilt Drum', values: { colorway: 'desert_scrap', accentColor: '#FF9E2C', towerHeight: 3.0, hasCatwalkAndTurbine: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wasteland_scrap_barricade', 'scavenger_watchtower', 'rusted_fuel_generator', 'apocalyptic_water_purifier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_oxide', 'desert_scrap', 'toxic_cobalt'], 'rust_oxide');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.0, 3.4, 2.6);
    const hasCatwalkAndTurbine = options.hasCatwalkAndTurbine !== undefined ? Boolean(options.hasCatwalkAndTurbine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasCatwalkAndTurbine, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rust_oxide: { tank: '#9E5A3C', patch: '#C87D4B', steel: '#4A5058', concrete: '#7D7B74', wood: '#7C5A3B', valve: '#C93B4B', glow: '#FF9E2C' },
        desert_scrap: { tank: '#B69362', patch: '#8F6242', steel: '#524E48', concrete: '#8E8575', wood: '#8A6744', valve: '#D4A24C', glow: '#FF9E2C' },
        toxic_cobalt: { tank: '#4D6A7B', patch: '#738C88', steel: '#3C444D', concrete: '#6F767B', wood: '#6A533E', valve: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rust_oxide;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        towerH: towerHeight * S,
        hasCatwalkAndTurbine,
        plinthW: 4.15 * S, plinthH: 0.24 * S, plinthD: 4.15 * S,
        pierW: 0.54 * S, pierH: 0.34 * S,
        legBotX: 1.32 * S, legBotZ: 1.32 * S,
        legTopX: 0.96 * S, legTopZ: 0.96 * S,
        deckW: 2.62 * S, deckH: 0.20 * S, deckD: 2.62 * S,
        rTank: 1.10 * S, tankH: 2.06 * S,
        rPipe: 0.19 * S, rDrum: 0.27 * S,
        roofH: 0.70 * S, rRoof: 1.28 * S
    });

    const deckY = L.plinthH + L.towerH;
    const tankBaseY = deckY + L.deckH - 0.03 * S;
    const tankTopY = tankBaseY + L.tankH;

    const matConcrete = makeMat('mat_tank_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_tank_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matTankBody = makeMat('mat_tank_body', 'primary_surface', {
        color: pal.tank, roughness: 0.62, metalness: 0.24, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matPatch = makeMat('mat_tank_patch', 'secondary_trim', {
        color: pal.patch, roughness: 0.54, metalness: 0.32, microKind: 'metal', weathering: 'subtle'
    });
    const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matValve = makeMat('mat_tank_valve', 'cloth_accent', {
        color: pal.valve, roughness: 0.38, metalness: 0.34
    });
    const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBeacon = makeMat('mat_tank_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_oxide;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tank_body) matByName.mat_tank_body.color.set(p.tank);
        if (matByName.mat_tank_patch) matByName.mat_tank_patch.color.set(p.patch);
        if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
        if (matByName.mat_tank_concrete) matByName.mat_tank_concrete.color.set(p.concrete);
        if (matByName.mat_tank_wood) matByName.mat_tank_wood.color.set(p.wood);
        if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.valve);
        if (matByName.mat_tank_beacon) {
            matByName.mat_tank_beacon.color.set(g);
            setDayEmissive(matByName.mat_tank_beacon, g, 0.24);
            setNightEmissive(matByName.mat_tank_beacon, g, 1.55);
        }
    });

    const h2oDecalMat = makeCanvasDecal('mat_tank_h2o_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2B2F36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 60, h - 78);
            ctx2d.lineTo(i * 60 + 28, h - 78);
            ctx2d.lineTo(i * 60 + 10, h - 28);
            ctx2d.lineTo(i * 60 - 18, h - 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2E8D5';
        ctx2d.font = 'bold 148px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('H2O', w * 0.5, h * 0.42, w - 96);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.fillText('POTABLE RESERVE', w * 0.5, h * 0.68, w - 96);
    }, { width: 512, height: 320, roughness: 0.48, metalness: 0.14 });

    const gaugeDecalMat = makeCanvasDecal('mat_tank_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx2d.fillStyle = '#EFE6D2';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#383E48';
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2E333B';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + r * 0.55, cy - r * 0.36);
        ctx2d.stroke();
        ctx2d.fillStyle = '#2E333B';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + r * 0.56, r * 1.1);
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.10, clipCircle: true });

    const plinth = markNamedPart(makeMesh('tank_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW, L.pierH, L.pierW, 0.04 * S, 2, 2.45, 0.82));
    const pierTopY = L.plinthH + L.pierH - 0.02 * S;
    const legBotY = L.plinthH + L.pierH * 0.72;
    const midY = legBotY + (deckY - legBotY) * 0.50;
    const midX = L.legBotX * 0.50 + L.legTopX * 0.50;
    const midZ = L.legBotZ * 0.50 + L.legTopZ * 0.50;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pier = makeMesh(`concrete_pier_${tag}`, pierGeo, matConcrete);
            pier.position.set(sx * L.legBotX, L.plinthH + L.pierH * 0.5 - 0.02 * S, sz * L.legBotZ);
            animGroup.add(pier);

            const leg = markNamedPart(makeStrutBetween(
                `stilt_leg_${tag}`,
                [sx * L.legBotX, legBotY, sz * L.legBotZ],
                [sx * L.legTopX, deckY + 0.04 * S, sz * L.legTopZ],
                [0.105 * S, 0.088 * S],
                matSteel,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            ));
            void leg;
        }
    }
    pierGeo.dispose();

    const braceFaces = [
        ['f', [-midX, midY, midZ], [midX, midY, midZ], [-L.legBotX, pierTopY, L.legBotZ], [L.legBotX, pierTopY, L.legBotZ], [-L.legTopX, deckY - 0.02 * S, L.legTopZ], [L.legTopX, deckY - 0.02 * S, L.legTopZ], [0, 0, 0.024 * S]],
        ['b', [-midX, midY, -midZ], [midX, midY, -midZ], [-L.legBotX, pierTopY, -L.legBotZ], [L.legBotX, pierTopY, -L.legBotZ], [-L.legTopX, deckY - 0.02 * S, -L.legTopZ], [L.legTopX, deckY - 0.02 * S, -L.legTopZ], [0, 0, -0.024 * S]],
        ['l', [midX, midY, -midZ], [midX, midY, midZ], [L.legBotX, pierTopY, -L.legBotZ], [L.legBotX, pierTopY, L.legBotZ], [L.legTopX, deckY - 0.02 * S, -L.legTopZ], [L.legTopX, deckY - 0.02 * S, L.legTopZ], [0.024 * S, 0, 0]],
        ['r', [-midX, midY, -midZ], [-midX, midY, midZ], [-L.legBotX, pierTopY, -L.legBotZ], [-L.legBotX, pierTopY, L.legBotZ], [-L.legTopX, deckY - 0.02 * S, -L.legTopZ], [-L.legTopX, deckY - 0.02 * S, L.legTopZ], [-0.024 * S, 0, 0]]
    ];
    for (const [tag, mA, mB, bA, bB, tA, tB, off] of braceFaces) {
        makeStrutBetween(`tie_beam_${tag}`, mA, mB, 0.056 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween(`xbrace_low_a_${tag}`, bA, [mB[0] + off[0], mB[1], mB[2] + off[2]], 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`xbrace_low_b_${tag}`, bB, [mA[0] - off[0], mA[1], mA[2] - off[2]], 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`xbrace_hi_a_${tag}`, [mA[0] + off[0], mA[1], mA[2] + off[2]], tB, 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`xbrace_hi_b_${tag}`, [mB[0] - off[0], mB[1], mB[2] - off[2]], tA, 0.032 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    }

    const riserH = tankBaseY - L.plinthH + 0.10 * S;
    const riserPairs = [
        [0, 0], [L.rPipe * 1.45, 0], [L.rPipe * 1.45, 0.14 * S], [L.rPipe, 0.18 * S],
        [L.rPipe, riserH * 0.34], [L.rPipe * 1.36, riserH * 0.34], [L.rPipe * 1.36, riserH * 0.34 + 0.09 * S], [L.rPipe, riserH * 0.34 + 0.09 * S],
        [L.rPipe, riserH * 0.68], [L.rPipe * 1.36, riserH * 0.68], [L.rPipe * 1.36, riserH * 0.68 + 0.09 * S], [L.rPipe, riserH * 0.68 + 0.09 * S],
        [L.rPipe, riserH], [0, riserH]
    ];
    const riserPipe = markNamedPart(makeMesh('central_riser_pipe', makeLatheProfile(riserPairs, 16), matSteel));
    riserPipe.position.set(0, L.plinthH - 0.02 * S, 0);
    animGroup.add(riserPipe);

    const valveY = L.plinthH + 0.92 * S;
    const valveZ = L.rPipe + 0.20 * S;
    makeStrutBetween('valve_stem', [0, valveY, L.rPipe * 0.6], [0, valveY, valveZ], 0.036 * S, matBrass, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
    const valvePts = [];
    const rWheel = 0.19 * S;
    for (let k = 0; k < 14; k++) {
        const a = (k / 14) * Math.PI * 2;
        valvePts.push([Math.cos(a) * rWheel, valveY + Math.sin(a) * rWheel, valveZ]);
    }
    const valveRim = markNamedPart(makeMesh('shutoff_valve_wheel', makeTaperedTube(valvePts, 0.024 * S, 20, 8, { closed: true }), matValve));
    animGroup.add(valveRim);
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2;
        makeStrutBetween(`valve_spoke_${k}`, [0, valveY, valveZ], [Math.cos(a) * rWheel, valveY + Math.sin(a) * rWheel, valveZ], 0.015 * S, matValve, { parent: animGroup, embed: 0.01 * S, radialSeg: 6 });
    }

    const pumpX = 0.56 * S, pumpZ = 0.44 * S;
    const pumpBox = markNamedPart(makeMesh('pump_control_box', makeRecessedPanel(0.68 * S, 0.78 * S, 0.46 * S, 0.07 * S, 0.08 * S, 0.02 * S), matPatch));
    pumpBox.position.set(pumpX, L.plinthH + 0.37 * S, pumpZ);
    animGroup.add(pumpBox);
    makeStrutBetween('pump_manifold_pipe', [0, L.plinthH + 0.44 * S, 0], [pumpX, L.plinthH + 0.44 * S, pumpZ], 0.075 * S, matSteel, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });

    const rGauge = 0.13 * S;
    const gaugeGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.06 * S], [rGauge * 0.88, 0.07 * S], [0, 0.07 * S]], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeMesh = makeMesh('pump_pressure_gauge', gaugeGeo, matBrass);
    gaugeMesh.position.set(pumpX, L.plinthH + 0.48 * S, pumpZ + 0.21 * S);
    animGroup.add(gaugeMesh);
    mountSurfaceDecal('pump_gauge_face', gaugeMesh, gaugeDecalMat, [rGauge * 1.72, rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const drumX = -0.74 * S, drumZ = 0.58 * S;
    const drumPairs = [
        [0, 0], [L.rDrum, 0], [L.rDrum * 1.04, 0.22 * S], [L.rDrum * 1.07, 0.25 * S], [L.rDrum * 1.04, 0.28 * S],
        [L.rDrum * 1.04, 0.48 * S], [L.rDrum * 1.07, 0.51 * S], [L.rDrum * 1.04, 0.54 * S], [L.rDrum, 0.74 * S], [0, 0.74 * S]
    ];
    const catchDrum = markNamedPart(makeMesh('rainwater_catch_drum', makeLatheProfile(drumPairs, 16), matPatch));
    catchDrum.position.set(drumX, L.plinthH - 0.02 * S, drumZ);
    animGroup.add(catchDrum);

    const overflowPts = [
        [-L.rTank * 0.52, tankBaseY + 0.05 * S, L.rTank * 0.36],
        [-L.rTank * 0.62, deckY - 0.18 * S, L.rTank * 0.48],
        [drumX, midY, drumZ],
        [drumX, L.plinthH + 0.68 * S, drumZ]
    ];
    const overflowPipe = makeMesh('overflow_downspout', makeTaperedTube(overflowPts, 0.048 * S, 18, 8, { capEnds: true }), matSteel);
    animGroup.add(overflowPipe);

    const crate = makeMesh('scavenger_supply_crate', makeRoundedBox(0.56 * S, 0.44 * S, 0.48 * S, 0.03 * S, 2, 2.45), matWood);
    crate.position.set(-0.68 * S, L.plinthH + 0.20 * S, -0.70 * S);
    crate.rotation.y = 0.22;
    animGroup.add(crate);

    const deckSlab = markNamedPart(makeMesh('tank_support_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.06 * S, 2, 2.45), matSteel));
    deckSlab.position.set(0, deckY + L.deckH * 0.5, 0);
    animGroup.add(deckSlab);

    const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.14 * S, 0.12 * S, 0.14 * S, 0.02 * S, 1, 2.5));
    const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.10 * S, L.deckD - 0.18 * S, 0.02 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const bx = makeMesh(`deck_beam_x_${sgn > 0 ? 'f' : 'b'}`, beamXGeo, matSteel);
        bx.position.set(0, deckY - 0.05 * S, sgn * L.legTopZ);
        const bz = makeMesh(`deck_beam_z_${sgn > 0 ? 'l' : 'r'}`, beamZGeo, matSteel);
        bz.position.set(sgn * L.legTopX, deckY - 0.11 * S, 0);
        animGroup.add(bx, bz);
    }
    beamXGeo.dispose();
    beamZGeo.dispose();

    const tankPairs = [
        [0, 0],
        [L.rTank * 0.96, 0],
        [L.rTank * 1.00, 0.08 * S],
        [L.rTank * 1.02, L.tankH * 0.48],
        [L.rTank * 0.99, L.tankH - 0.10 * S],
        [L.rTank * 1.03, L.tankH - 0.04 * S],
        [L.rTank * 1.03, L.tankH],
        [0, L.tankH]
    ];
    const tankDrum = markNamedPart(makeMesh('water_tank_drum', makeLatheProfile(tankPairs, 24), matTankBody));
    tankDrum.position.set(0, tankBaseY, 0);
    animGroup.add(tankDrum);

    const rHoop = L.rTank + 0.052 * S;
    const hoopGeo = makeLatheProfile([[0, 0], [rHoop, 0], [rHoop, 0.085 * S], [0, 0.085 * S]], 24);
    for (const [hi, frac] of [0.18, 0.50, 0.82].entries()) {
        const hoop = makeMesh(`tank_tension_hoop_${hi + 1}`, hoopGeo, matSteel);
        hoop.position.set(0, tankBaseY + L.tankH * frac, 0);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const rivetGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.042 * S, 0.012 * S, 1, 2.5);
    const patchDefs = [
        [0.72, 0.64, 0.62 * S, 0.46 * S, matPatch],
        [-1.18, 0.34, 0.68 * S, 0.42 * S, matSteel],
        [2.48, 0.56, 0.72 * S, 0.48 * S, matPatch]
    ];
    for (const [pi, [ang, yFrac, pw, ph, pMat]] of patchDefs.entries()) {
        const patchGeo = makeCurvedPatch(pw, ph, 0.032 * S, 1.0 / (L.rTank * 1.04), 0, { segX: 8, segY: 4 });
        const patch = makeMesh(`tank_scrap_patch_${pi + 1}`, patchGeo, pMat);
        const rSurf = L.rTank + 0.026 * S;
        const py = tankBaseY + L.tankH * yFrac;
        patch.position.set(Math.sin(ang) * rSurf, py, Math.cos(ang) * rSurf);
        patch.rotation.y = ang;
        animGroup.add(patch);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const rv = makeMesh(`patch_${pi + 1}_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
                const rAng = ang + (sx * pw * 0.36) / rSurf;
                rv.position.set(Math.sin(rAng) * (rSurf + 0.016 * S), py + sy * ph * 0.34, Math.cos(rAng) * (rSurf + 0.016 * S));
                rv.rotation.y = rAng;
                animGroup.add(rv);
            }
        }
    }
    rivetGeo.dispose();

    const signY = tankBaseY + L.tankH * 0.54;
    const signZ = L.rTank + 0.11 * S;
    const signPlate = markNamedPart(makeMesh('tank_h2o_signboard', makeRoundedBox(1.04 * S, 0.62 * S, 0.055 * S, 0.018 * S, 2, 2.45), matSteel));
    signPlate.position.set(0, signY, signZ);
    animGroup.add(signPlate);
    for (const sx of [-0.36 * S, 0.36 * S]) {
        for (const sy of [-0.18 * S, 0.18 * S]) {
            makeStrutBetween(`sign_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, [sx, signY + sy, L.rTank * 0.88], [sx, signY + sy, signZ], 0.024 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        }
    }
    mountSurfaceDecal('tank_h2o_decal', signPlate, h2oDecalMat, [0.94 * S, 0.52 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const roofPairs = [
        [0, 0],
        [L.rRoof, 0],
        [L.rRoof, 0.065 * S],
        [L.rRoof * 0.94, 0.10 * S],
        [0.24 * S, L.roofH - 0.05 * S],
        [0.19 * S, L.roofH],
        [0, L.roofH]
    ];
    const roofCap = markNamedPart(makeMesh('tank_conical_roof', makeLatheProfile(roofPairs, 24), matSteel));
    roofCap.position.set(0, tankTopY - 0.03 * S, 0);
    animGroup.add(roofCap);

    const hatchY = tankTopY + L.roofH * 0.44;
    const roofHatch = makeMesh('roof_inspection_hatch', makeRoundedBox(0.46 * S, 0.18 * S, 0.46 * S, 0.03 * S, 2, 2.45), matPatch);
    roofHatch.position.set(-0.44 * S, hatchY, 0.34 * S);
    roofHatch.rotation.set(0.24, 0.42, 0.34);
    animGroup.add(roofHatch);

    const ventPts = [
        [-0.30 * S, tankTopY + L.roofH * 0.40, -0.42 * S],
        [-0.30 * S, tankTopY + L.roofH + 0.18 * S, -0.42 * S],
        [-0.44 * S, tankTopY + L.roofH + 0.28 * S, -0.42 * S],
        [-0.54 * S, tankTopY + L.roofH + 0.14 * S, -0.42 * S]
    ];
    const ventPipe = makeMesh('roof_breather_vent', makeTaperedTube(ventPts, 0.044 * S, 16, 8, { capEnds: true }), matSteel);
    animGroup.add(ventPipe);

    const ladBotX = L.legBotX + 0.18 * S;
    const ladTopX = L.deckW * 0.5 + 0.10 * S;
    const ladTopY = deckY + L.deckH + 0.56 * S;
    const ladHalfW = 0.21 * S;
    for (const sz of [-1, 1]) {
        makeStrutBetween(`ladder_rail_${sz > 0 ? 'f' : 'b'}`, [ladBotX, L.plinthH, sz * ladHalfW], [ladTopX, ladTopY, sz * ladHalfW], 0.028 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        makeStrutBetween(`ladder_tie_${sz > 0 ? 'f' : 'b'}`, [L.deckW * 0.44, deckY + L.deckH * 0.5, sz * ladHalfW], [ladTopX + 0.03 * S, deckY + L.deckH * 0.5, sz * ladHalfW], 0.024 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
    }
    const rungCount = Math.max(7, Math.round(L.towerH / (0.34 * S)));
    for (let r = 1; r <= rungCount; r++) {
        const t = r / (rungCount + 1);
        const rx = ladBotX + (ladTopX - ladBotX) * t;
        const ry = L.plinthH + (ladTopY - 0.36 * S - L.plinthH) * t;
        makeStrutBetween(`ladder_rung_${r}`, [rx, ry, -ladHalfW], [rx, ry, ladHalfW], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    let roofMountY = tankTopY + L.roofH + 0.04 * S;

    if (L.hasCatwalkAndTurbine) {
        const catW = L.deckW + 0.72 * S;
        const catD = L.deckD + 0.72 * S;
        const catY = deckY + L.deckH * 0.5;
        const railH = 0.74 * S;

        const frontWalk = markNamedPart(makeMesh('catwalk_front_deck', makeRoundedBox(catW, 0.12 * S, 0.52 * S, 0.03 * S, 2, 2.45), matWood));
        frontWalk.position.set(0, catY - 0.02 * S, L.deckD * 0.5 + 0.16 * S);
        const sideWalk = makeMesh('catwalk_side_deck', makeRoundedBox(0.52 * S, 0.12 * S, catD - 0.40 * S, 0.03 * S, 2, 2.45), matWood);
        sideWalk.position.set(-(L.deckW * 0.5 + 0.16 * S), catY - 0.02 * S, -0.06 * S);
        animGroup.add(frontWalk, sideWalk);

        const plankGeo = makeRoundedBox(0.42 * S, 0.045 * S, 0.46 * S, 0.012 * S, 1, 2.5);
        for (let p = 0; p < 5; p++) {
            const pl = makeMesh(`catwalk_plank_${p + 1}`, plankGeo, matWood);
            pl.position.set(-1.05 * S + p * 0.52 * S, catY + 0.048 * S, L.deckD * 0.5 + 0.16 * S);
            pl.rotation.z = (rand() - 0.5) * 0.05;
            pl.rotation.y = (rand() - 0.5) * 0.06;
            animGroup.add(pl);
        }
        plankGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(`catwalk_brace_f_${sx > 0 ? 'l' : 'r'}`, [sx * L.legTopX, deckY - 0.52 * S, L.legTopZ], [sx * (catW * 0.44), catY - 0.04 * S, L.deckD * 0.5 + 0.34 * S], 0.034 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        }
        makeStrutBetween('catwalk_brace_side', [-L.legTopX, deckY - 0.52 * S, -L.legTopZ * 0.55], [-(L.deckW * 0.5 + 0.34 * S), catY - 0.04 * S, -L.legTopZ * 0.55], 0.034 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });

        const postPts = [
            [catW * 0.48, L.deckD * 0.5 + 0.36 * S],
            [0, L.deckD * 0.5 + 0.36 * S],
            [-catW * 0.48, L.deckD * 0.5 + 0.36 * S],
            [-catW * 0.48, 0],
            [-catW * 0.48, -catD * 0.46]
        ];
        for (const [pi, [px, pz]] of postPts.entries()) {
            makeStrutBetween(`guardrail_post_${pi + 1}`, [px, catY, pz], [px, catY + railH, pz], 0.026 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        }
        for (let i = 0; i < postPts.length - 1; i++) {
            const [x0, z0] = postPts[i];
            const [x1, z1] = postPts[i + 1];
            makeStrutBetween(`guardrail_top_${i + 1}`, [x0, catY + railH - 0.03 * S, z0], [x1, catY + railH - 0.03 * S, z1], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
            makeStrutBetween(`guardrail_mid_${i + 1}`, [x0, catY + railH * 0.52, z0], [x1, catY + railH * 0.52, z1], 0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        }

        const awnX = -(L.rTank + 0.38 * S);
        const awnY = tankBaseY + L.tankH * 0.52;
        const awning = markNamedPart(makeMesh('scrap_rain_awning', makeRoundedBox(0.78 * S, 0.06 * S, 1.18 * S, 0.018 * S, 2, 2.45), matPatch));
        awning.position.set(awnX, awnY, -0.08 * S);
        awning.rotation.z = 0.34;
        animGroup.add(awning);
        for (const sz of [-0.42 * S, 0.26 * S]) {
            makeStrutBetween(`awning_strut_${sz > 0 ? 'f' : 'b'}`, [-L.rTank * 0.92, awnY - 0.34 * S, sz], [awnX - 0.22 * S, awnY - 0.08 * S, sz], 0.024 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });
        }

        const lantX = catW * 0.48;
        const lantZ = L.deckD * 0.5 + 0.36 * S;
        const lantArmY = catY + railH + 0.38 * S;
        makeStrutBetween('lantern_pole', [lantX, catY + railH - 0.05 * S, lantZ], [lantX, lantArmY, lantZ], 0.026 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween('lantern_arm', [lantX, lantArmY, lantZ], [lantX, lantArmY, lantZ + 0.32 * S], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween('lantern_chain', [lantX, lantArmY, lantZ + 0.28 * S], [lantX, lantArmY - 0.16 * S, lantZ + 0.28 * S], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 });
        const lantCap = makeMesh('harbor_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.08 * S, 0.08 * S], [0, 0.08 * S]], 12), matSteel);
        lantCap.position.set(lantX, lantArmY - 0.22 * S, lantZ + 0.28 * S);
        const lantCore = makeMesh('harbor_lantern_glow', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.03 * S, 2, 2.4), matBeacon, false);
        lantCore.position.set(lantX, lantArmY - 0.30 * S, lantZ + 0.28 * S);
        animGroup.add(lantCap, lantCore);

        const mastX = 0.22 * S, mastZ = -0.16 * S;
        const mastBaseY = tankTopY + L.roofH * 0.62;
        const mastTopY = tankTopY + L.roofH + 1.18 * S;
        makeStrutBetween('beacon_mast_pole', [mastX, mastBaseY, mastZ], [mastX, mastTopY, mastZ], 0.036 * S, matSteel, { parent: animGroup, embed: 0.05 * S, radialSeg: 8 });

        const hubY = mastTopY - 0.32 * S;
        const vaneHub = makeMesh('wind_vane_hub', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.09 * S, 0.12 * S], [0, 0.12 * S]], 12), matBrass);
        vaneHub.position.set(mastX, hubY - 0.06 * S, mastZ);
        animGroup.add(vaneHub);

        const bladePts = [[0, -0.04 * S], [0.46 * S, -0.09 * S], [0.52 * S, 0.06 * S], [0.04 * S, 0.06 * S]];
        const bladeGeo = makeBeveledExtrude(bladePts, 0.022 * S, 0.008 * S, { cornerRadius: 0.015 * S });
        for (let b = 0; b < 3; b++) {
            const ang = (b / 3) * Math.PI * 2 + 0.35;
            const blade = makeMesh(`wind_vane_blade_${b + 1}`, bladeGeo, matPatch);
            blade.position.set(mastX, hubY, mastZ);
            blade.rotation.set(0.24, ang, 0);
            animGroup.add(blade);
        }
        bladeGeo.dispose();

        const beaconBase = makeMesh('roof_beacon_collar', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.08 * S], [0, 0.08 * S]], 12), matSteel);
        beaconBase.position.set(mastX, mastTopY - 0.02 * S, mastZ);
        const beaconBulb = markNamedPart(makeMesh('roof_beacon_dome', makeSmoothBlob(0.11 * S, { wSeg: 12, hSeg: 10, amp: 0.03, scaleY: 1.18 }), matBeacon, false));
        beaconBulb.position.set(mastX, mastTopY + 0.12 * S, mastZ);
        animGroup.add(beaconBase, beaconBulb);

        roofMountY = mastTopY + 0.24 * S;
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [pumpX, L.plinthH + 0.42 * S, pumpZ + 0.26 * S], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_tank_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(tankDrum, { name: 'col_tank_drum', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_tank_stilts',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthH + L.towerH * 0.5, 0],
        halfExtents: [L.legBotX * 0.92, L.towerH * 0.5, L.legBotZ * 0.92],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}