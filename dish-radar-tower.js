// Asset: dish_radar_tower | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Tapered 4-leg lattice radar tower on concrete plinth -> 360° slew turntable -> pitching parabolic dish + tripod feed horn + telescoping hydraulic actuator.
// Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot + gear_pivot pinion + buildTelescopingPiston elevation actuator).

export const meta = {
    id: 'dish_radar_tower',
    name: 'Dish Radar Tower',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_scanner', 'pipe_ports'],
    sceneTags: ['radar', 'dish', 'tower', 'space', 'telemetry', 'antenna', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_olive', 'deep_telemetry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasSideRelay: { type: 'boolean', group: 'structure', default: true },
        hasAuxArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Relay Tower', values: { colorway: 'orbital_white', accentColor: '', towerHeight: 1.0, hasSideRelay: true, hasAuxArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Dish', values: { colorway: 'tactical_olive', accentColor: '', towerHeight: 0.82, hasSideRelay: false, hasAuxArray: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Deep-Space Array', values: { colorway: 'deep_telemetry', accentColor: '', towerHeight: 1.24, hasSideRelay: true, hasAuxArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Scan Active', values: { colorway: 'orbital_white', accentColor: '#00E5FF', towerHeight: 1.05, hasSideRelay: true, hasAuxArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tactical Clean Mast', values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', towerHeight: 0.94, hasSideRelay: false, hasAuxArray: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_solar_array', 'telemetry_comms_bunker', 'fuel_manifold_pump', 'cryo_cooling_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeCogPoints,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_olive', 'deep_telemetry'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 0.80, 1.25, 1.0);
    const hasSideRelay = options.hasSideRelay !== undefined ? Boolean(options.hasSideRelay) : true;
    const hasAuxArray = options.hasAuxArray !== undefined ? Boolean(options.hasAuxArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSideRelay, hasAuxArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: {
            primary: '#E6ECF2', dish: '#F2F6FA', darkIron: '#3A414A',
            metal: '#B8C4D0', brass: '#D4A24C', concrete: '#6A727E',
            trim: '#E86A33', glow: '#00E5FF'
        },
        tactical_olive: {
            primary: '#5C6B54', dish: '#C7CCB8', darkIron: '#32383A',
            metal: '#9CA6AE', brass: '#C89B46', concrete: '#5F646B',
            trim: '#D98E2B', glow: '#FF9E2C'
        },
        deep_telemetry: {
            primary: '#2F4D75', dish: '#DCE6F2', darkIron: '#2B313C',
            metal: '#C2CEDB', brass: '#E0AC4F', concrete: '#575F6B',
            trim: '#3D8AF7', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const H = towerHeight;
    const baseH = 0.20 * S;
    const trussH = 1.50 * S * H;
    const platformY = baseH + trussH;
    const platH = 0.12 * S;
    const deckTopY = platformY + platH;
    const slewY = deckTopY + 0.16 * S;

    const L = strictLayout({
        S, H,
        baseW: 1.66 * S, baseH, baseD: 1.66 * S,
        legBotX: 0.56 * S, legTopX: 0.34 * S, rLeg: 0.052 * S,
        trussH, platformY, platW: 1.18 * S, platH, deckTopY,
        slewY, rSlew: 0.36 * S, rPinion: 0.12 * S,
        trunnionH: 0.80 * S, trunnionHalfW: 0.33 * S,
        rDish: 0.78 * S, dishZ: 0.14 * S, rHub: 0.22 * S,
        feedZ: 0.78 * S, rFeed: 0.095 * S,
        hasSideRelay, hasAuxArray
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matConcrete = makeMat('mat_radar_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matPrimary = makeMat('mat_radar_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.44, metalness: 0.16, microKind: 'panel_lines'
    });
    const matDish = makeMat('mat_radar_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.36, metalness: 0.20, aoAxis: 'radial_z', microKind: 'panel_lines'
    });
    const matDarkIron = makeMat('mat_radar_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82
    });
    const matTrim = makeMat('mat_radar_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.14
    });
    const matMetal = makeMat('mat_radar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_radar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
        transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
    });
    const matBeacon = makeMat('mat_radar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_radar_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1721';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E4D5C';
        ctx2d.lineWidth = 4;
        for (let r = 1; r <= 3; r++) {
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.13 * r, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.08, h * 0.5); ctx2d.lineTo(w * 0.92, h * 0.5);
        ctx2d.moveTo(w * 0.5, h * 0.08); ctx2d.lineTo(w * 0.5, h * 0.92);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.80, h * 0.24);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath(); ctx2d.arc(w * 0.68, h * 0.34, 9, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#DCE8F2';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('SCAN 360', 16, h - 18, w - 32);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_radar_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D8E2EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, -Math.PI * 0.85, -Math.PI * 0.15); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_radar_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#E86A33';
        ctx2d.fillRect(10, 18, w - 20, 44);
        ctx2d.fillStyle = '#181D24';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RF-09 ARRAY', w * 0.5, 50, w - 32);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('HIGH GAIN · X-BAND', w * 0.5, 98, w - 24);
    }, { width: 256, height: 128, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_concrete) matByName.mat_radar_concrete.color.set(p.concrete);
        if (matByName.mat_radar_primary) matByName.mat_radar_primary.color.set(p.primary);
        if (matByName.mat_radar_dish) matByName.mat_radar_dish.color.set(p.dish);
        if (matByName.mat_radar_iron) matByName.mat_radar_iron.color.set(p.darkIron);
        if (matByName.mat_radar_trim) matByName.mat_radar_trim.color.set(p.trim);
        if (matByName.mat_radar_metal) matByName.mat_radar_metal.color.set(p.metal);
        if (matByName.mat_radar_brass) matByName.mat_radar_brass.color.set(p.brass);
        if (matByName.mat_radar_beacon) {
            matByName.mat_radar_beacon.color.set(g);
            setDayEmissive(matByName.mat_radar_beacon, g, 0.35);
            setNightEmissive(matByName.mat_radar_beacon, g, 1.65);
        }
        if (matByName.mat_radar_screen) {
            setDayEmissive(matByName.mat_radar_screen, g, 0.28);
            setNightEmissive(matByName.mat_radar_screen, g, 1.35);
        }
        if (matByName.mat_radar_gauge) {
            setDayEmissive(matByName.mat_radar_gauge, g, 0.20);
            setNightEmissive(matByName.mat_radar_gauge, g, 1.10);
        }
    });

    // 1. Concrete Foundation Plinth & Corner Footings
    const basePlinth = markNamedPart(makeMesh(
        'radar_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, smooth, 0.94)),
        matConcrete
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const shoeGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.018 * S, 2, smooth);
    const boltGeo = makeRoundedBox(0.045 * S, 0.032 * S, 0.045 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const shoe = makeMesh(`radar_leg_shoe_${tag}`, shoeGeo, matDarkIron);
            shoe.position.set(sx * L.legBotX, L.baseH + 0.025 * S, sz * L.legBotX);
            animGroup.add(shoe);
            const bolt = makeMesh(`radar_anchor_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    shoeGeo.dispose();
    boltGeo.dispose();

    // 2. Central Conduit Column & Pipe Manifold Ports
    const coreColGeo = makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.24 * S, 0.08 * S],
        [0.145 * S, 0.12 * S],
        [0.145 * S, L.trussH * 0.46],
        [0.185 * S, L.trussH * 0.48],
        [0.185 * S, L.trussH * 0.52],
        [0.14 * S, L.trussH * 0.54],
        [0.14 * S, L.trussH + 0.04 * S],
        [0, L.trussH + 0.04 * S]
    ], 14);
    const coreColumn = markNamedPart(makeMesh('radar_central_conduit', coreColGeo, matDarkIron));
    coreColumn.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(coreColumn);
    coreColGeo.dispose();

    const manifoldBox = makeMesh('radar_base_manifold', makeRoundedBox(0.54 * S, 0.28 * S, 0.36 * S, 0.028 * S, 2, smooth), matPrimary);
    manifoldBox.position.set(0, L.baseH + 0.13 * S, 0);
    animGroup.add(manifoldBox);

    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
        [0.085 * S, 0.032 * S], [0.085 * S, 0.16 * S], [0.055 * S, 0.16 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`radar_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * 0.25 * S, L.baseH + 0.14 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. Tapered 4-Leg Lattice Truss Tower & Cross-Bracing
    const evalLegXY = (u) => L.legBotX + (L.legTopX - L.legBotX) * u;
    const evalLegY = (u) => L.baseH + L.trussH * u;
    const corners = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
    for (let i = 0; i < 4; i++) {
        const [sx, sz] = corners[i];
        makeStrutBetween(
            `radar_truss_leg_${i + 1}`,
            [sx * L.legBotX, L.baseH - 0.01 * S, sz * L.legBotX],
            [sx * L.legTopX, L.platformY + 0.02 * S, sz * L.legTopX],
            [L.rLeg, L.rLeg * 0.84],
            matPrimary,
            { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
        );
    }

    const tiers = [0.35, 0.68];
    for (let t = 0; t < tiers.length; t++) {
        const u = tiers[t];
        const yT = evalLegY(u);
        const hW = evalLegXY(u);
        for (let i = 0; i < 4; i++) {
            const [sx1, sz1] = corners[i];
            const [sx2, sz2] = corners[(i + 1) % 4];
            makeStrutBetween(
                `radar_collar_${t + 1}_${i + 1}`,
                [sx1 * hW, yT, sz1 * hW],
                [sx2 * hW, yT, sz2 * hW],
                0.026 * S,
                matDarkIron,
                { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }

    const bayRanges = [[0.03, 0.35], [0.35, 0.68], [0.68, 0.97]];
    for (let b = 0; b < bayRanges.length; b++) {
        const [u0, u1] = bayRanges[b];
        const y0 = evalLegY(u0);
        const y1 = evalLegY(u1);
        const w0 = evalLegXY(u0);
        const w1 = evalLegXY(u1);
        for (let i = 0; i < 4; i++) {
            const [sx1, sz1] = corners[i];
            const [sx2, sz2] = corners[(i + 1) % 4];
            const nx = (sx1 === sx2) ? sx1 * 0.010 * S : 0;
            const nz = (sz1 === sz2) ? sz1 * 0.010 * S : 0;
            makeStrutBetween(
                `radar_brace_a_${b + 1}_${i + 1}`,
                [sx1 * w0 + nx, y0, sz1 * w0 + nz],
                [sx2 * w1 + nx, y1, sz2 * w1 + nz],
                0.017 * S,
                matDarkIron,
                { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `radar_brace_b_${b + 1}_${i + 1}`,
                [sx2 * w0 - nx, y0, sz2 * w0 - nz],
                [sx1 * w1 - nx, y1, sz1 * w1 - nz],
                0.017 * S,
                matDarkIron,
                { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Front Maintenance Access Ladder (+Z face, slightly proud of truss)
    const ladderX = 0.12 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `radar_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * ladderX, L.baseH - 0.01 * S, L.legBotX + 0.07 * S],
            [sx * ladderX, L.deckTopY + 0.02 * S, L.legTopX + 0.07 * S],
            0.016 * S,
            matBrass,
            { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.6) / rungCount;
        const ry = L.baseH + (L.deckTopY - L.baseH) * u;
        const rz = (L.legBotX + (L.legTopX - L.legBotX) * u) + 0.07 * S;
        makeStrutBetween(
            `radar_ladder_rung_${r + 1}`,
            [-ladderX, ry, rz],
            [ladderX, ry, rz],
            0.012 * S,
            matMetal,
            { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
        );
    }

    // 4. Upper Service Platform, Safety Handrails & Slew Pedestal
    const platDeck = markNamedPart(makeMesh(
        'radar_service_platform',
        bakeConvexEdgeHighlight(makeRoundedBox(L.platW, L.platH, L.platW, 0.032 * S, 2, smooth)),
        matPrimary
    ));
    platDeck.position.set(0, L.platformY + L.platH * 0.5, 0);
    animGroup.add(platDeck);

    const trimBand = makeMesh(
        'radar_platform_trim',
        makeRoundedBox(L.platW + 0.024 * S, 0.038 * S, L.platW + 0.024 * S, 0.012 * S, 1, 2.6),
        matTrim
    );
    trimBand.position.set(0, L.platformY + L.platH * 0.5, 0);
    animGroup.add(trimBand);

    const railH = 0.22 * S;
    const railHalf = L.platW * 0.45;
    for (let i = 0; i < 4; i++) {
        const [sx, sz] = corners[i];
        makeStrutBetween(
            `radar_rail_post_${i + 1}`,
            [sx * railHalf, L.deckTopY - 0.015 * S, sz * railHalf],
            [sx * railHalf, L.deckTopY + railH, sz * railHalf],
            0.016 * S,
            matDarkIron,
            { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
        );
        const [nx, nz] = corners[(i + 1) % 4];
        if (i !== 0) {
            makeStrutBetween(
                `radar_rail_top_${i + 1}`,
                [sx * railHalf, L.deckTopY + railH - 0.008 * S, sz * railHalf],
                [nx * railHalf, L.deckTopY + railH - 0.008 * S, nz * railHalf],
                0.014 * S,
                matBrass,
                { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    const slewBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rSlew * 1.12, 0],
        [L.rSlew * 1.06, 0.08 * S],
        [L.rSlew * 0.92, 0.16 * S],
        [0, 0.16 * S]
    ], 16);
    const slewBase = markNamedPart(makeMesh('radar_slew_pedestal', slewBaseGeo, matDarkIron));
    slewBase.position.set(0, L.deckTopY - 0.01 * S, 0);
    animGroup.add(slewBase);
    slewBaseGeo.dispose();

    // Meshing Azimuth Drive Pinion Gear (gear_pivot on static deck)
    const pinionDist = L.rSlew + L.rPinion * 0.88;
    const pinionX = pinionDist * 0.707;
    const pinionZ = pinionDist * 0.707;
    const motorHousing = makeMesh(
        'radar_drive_motor',
        makeRoundedBox(0.16 * S, 0.16 * S, 0.16 * S, 0.022 * S, 2, smooth),
        matDarkIron
    );
    motorHousing.position.set(pinionX, L.deckTopY + 0.075 * S, pinionZ);
    animGroup.add(motorHousing);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [pinionX, L.slewY, pinionZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(8, L.rPinion, L.rPinion * 0.76, 0.45),
        0.075 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('radar_drive_pinion', pinionGeo, matBrass)));
    pinionGeo.dispose();

    // 5. Asymmetric Side Telemetry Cabinet (Strictly below yaw sweep plane)
    if (L.hasSideRelay) {
        const cabW = 0.40 * S;
        const cabH = 0.62 * S;
        const cabD = 0.34 * S;
        const cabX = -0.60 * S;
        const cabZ = 0.08 * S;
        const cabinet = markNamedPart(makeMesh(
            'radar_relay_cabinet',
            bakeConvexEdgeHighlight(makeRecessedPanel(cabW, cabH, cabD, 0.042 * S, 0.032 * S, 0.016 * S, { face: '+z' })),
            matPrimary
        ));
        cabinet.position.set(cabX, L.baseH + cabH * 0.5 - 0.01 * S, cabZ);
        animGroup.add(cabinet);

        mountSurfaceDecal('radar_telemetry_screen', cabinet, matScreen, [0.24 * S, 0.24 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.032 * S,
            offsetUV: [0, 0.11 * S], surfaceOffset: 0.004 * S, parent: animGroup
        });

        const dialBezelGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.095 * S, 0.024 * S], [0.082 * S, 0.028 * S], [0, 0.028 * S]
        ], 16);
        dialBezelGeo.rotateX(Math.PI * 0.5);
        const dialBezel = makeMesh('radar_signal_dial', dialBezelGeo, matBrass);
        dialBezel.position.set(cabX - 0.06 * S, L.baseH + 0.14 * S, cabZ + cabD * 0.5 - 0.006 * S);
        animGroup.add(dialBezel);
        dialBezelGeo.dispose();

        mountSurfaceDecal('radar_signal_gauge', dialBezel, matGauge, [0.14 * S, 0.14 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const conduitGeo = makeTaperedTube([
            [cabX + cabW * 0.42, L.baseH + 0.32 * S, cabZ],
            [cabX + cabW * 0.72, L.baseH + 0.30 * S, cabZ * 0.5],
            [-0.14 * S, L.baseH + 0.22 * S, 0]
        ], 0.032 * S, 10, 8);
        animGroup.add(makeMesh('radar_relay_conduit', conduitGeo, matDarkIron));
        conduitGeo.dispose();

        const whipTopY = Math.min(L.platformY - 0.12 * S, L.baseH + cabH + 0.58 * S);
        makeStrutBetween(
            'radar_whip_antenna',
            [cabX - 0.10 * S, L.baseH + cabH - 0.02 * S, cabZ - 0.06 * S],
            [cabX - 0.12 * S, whipTopY, cabZ - 0.06 * S],
            [0.018 * S, 0.008 * S],
            matMetal,
            { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
        );
        const whipTip = makeMesh('radar_whip_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matBeacon, false);
        whipTip.position.set(cabX - 0.12 * S, whipTopY + 0.012 * S, cabZ - 0.06 * S);
        animGroup.add(whipTip);
    }

    // 6. 360° Rotating Turntable (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlew, L.rSlew * 0.85, 0.46),
        0.08 * S, 0.009 * S, { axis: 'y', bevelSegments: 1 }
    ));
    turretYawPivot.add(markNamedPart(makeMesh('radar_slew_ring_gear', slewGearGeo, matMetal)));
    slewGearGeo.dispose();

    const yokeDeck = markNamedPart(makeMesh(
        'radar_turntable_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.15 * S, 0.78 * S, 0.032 * S, 2, smooth)),
        matPrimary
    ));
    yokeDeck.position.set(0, 0.11 * S, -0.02 * S);
    turretYawPivot.add(yokeDeck);

    // Twin Vertical Trunnion Cheeks
    const cheekPts = [
        [-0.22 * S, 0], [0.22 * S, 0],
        [0.14 * S, L.trunnionH + 0.02 * S], [0.06 * S, L.trunnionH + 0.10 * S],
        [-0.08 * S, L.trunnionH + 0.10 * S], [-0.18 * S, L.trunnionH - 0.02 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.10 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    const capGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.08 * S, 0.065 * S], [0, 0.065 * S]], 12);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`radar_trunnion_cheek_${side}`, cheekGeo, matDarkIron));
        cheek.position.set(sx * L.trunnionHalfW, 0.14 * S, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`radar_trunnion_cap_${side}`, capGeo, matBrass);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * (L.trunnionHalfW + 0.045 * S), L.trunnionH, 0);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Rear Counterweight Transceiver Pack (Rich back_34 Silhouette)
    const rearPack = markNamedPart(makeMesh(
        'radar_rear_transceiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.30 * S, 0.032 * S, 2, smooth)),
        matPrimary
    ));
    rearPack.position.set(0, 0.31 * S, -0.30 * S);
    turretYawPivot.add(rearPack);

    mountSurfaceDecal('radar_rear_stencil', rearPack, matStencil, [0.42 * S, 0.18 * S], {
        face: '-z', offsetUV: [0, 0.03 * S], surfaceOffset: 0.0045 * S, parent: turretYawPivot
    });

    const finGeo = makeRoundedBox(0.42 * S, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`radar_rear_fin_${f + 1}`, finGeo, matDarkIron);
        fin.position.set(0, 0.20 * S + f * 0.07 * S, -0.455 * S);
        turretYawPivot.add(fin);
    }
    finGeo.dispose();

    const rearBeaconBase = makeMesh(
        'radar_turret_beacon_base',
        makeLatheProfile([[0, 0], [0.06 * S, 0], [0.05 * S, 0.05 * S], [0, 0.05 * S]], 10),
        matDarkIron
    );
    rearBeaconBase.position.set(0.20 * S, 0.47 * S, -0.30 * S);
    const rearBeacon = makeMesh('radar_turret_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matBeacon, false);
    rearBeacon.position.set(0.20 * S, 0.54 * S, -0.30 * S);
    turretYawPivot.add(rearBeaconBase, rearBeacon);

    // 7. Pitching Parabolic Dish Assembly (barrel_pitch_pivot -> dish_tilt_offset)
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionH, 0], {
        role: 'turret_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 12] }
    }));
    const dishOffset = makeOffsetGroup(barrelPitchPivot, 'dish_tilt_offset', { rot: [-0.46, 0, 0], pos: [0, 0, 0] });

    // Horizontal Trunnion Axle & Central Backing Hub
    makeStrutBetween(
        'radar_trunnion_axle',
        [-L.trunnionHalfW, 0, 0],
        [L.trunnionHalfW, 0, 0],
        0.068 * S,
        matMetal,
        { embed: 0.02 * S, radialSeg: 12, parent: dishOffset }
    );

    const hubGeo = makeLatheProfile([
        [0, -0.18 * S],
        [L.rHub * 0.82, -0.18 * S],
        [L.rHub, -0.12 * S],
        [L.rHub, 0.14 * S],
        [L.rHub * 0.72, 0.18 * S],
        [0, 0.18 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    const dishHub = markNamedPart(makeMesh('radar_dish_hub', hubGeo, matDarkIron));
    dishHub.position.set(0, 0, 0.02 * S);
    dishOffset.add(dishHub);
    hubGeo.dispose();

    // Watertight Double-Walled Parabolic Dish Reflector (+Z facing)
    const dishGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rDish * 0.26, -0.045 * S],
        [L.rDish * 0.54, 0.015 * S],
        [L.rDish * 0.80, 0.115 * S],
        [L.rDish * 0.99, 0.245 * S],
        [L.rDish * 1.03, 0.275 * S],
        [L.rDish * 1.00, 0.305 * S],
        [L.rDish * 0.93, 0.290 * S],
        [L.rDish * 0.75, 0.175 * S],
        [L.rDish * 0.48, 0.075 * S],
        [L.rDish * 0.22, 0.025 * S],
        [0, 0.012 * S]
    ], 24);
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('radar_parabolic_dish', dishGeo, matDish));
    dishMesh.position.set(0, 0, L.dishZ);
    dishOffset.add(dishMesh);
    dishGeo.dispose();

    // Outer Trim Accent Ring on Dish Rim
    const rimTorus = new THREE.TorusGeometry(L.rDish * 1.005, 0.022 * S, 8, 24);
    const dishRimTrim = makeMesh('radar_dish_rim_trim', rimTorus, matTrim);
    dishRimTrim.position.set(0, 0, L.dishZ + 0.285 * S);
    dishOffset.add(dishRimTrim);
    rimTorus.dispose();

    // 6 Rear Structural Backing Ribs (back_34 & top_down silhouette detail)
    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2 + Math.PI / 6;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(
            `radar_dish_rib_${k + 1}`,
            [ca * L.rHub * 0.78, sa * L.rHub * 0.78, -0.06 * S],
            [ca * L.rDish * 0.92, sa * L.rDish * 0.92, L.dishZ + 0.20 * S],
            [0.026 * S, 0.016 * S],
            matDarkIron,
            { embed: 0.018 * S, radialSeg: 8, parent: dishOffset }
        );
    }

    // 3 Tripod Feed-Horn Struts + Central Emitter Assembly
    for (let k = 0; k < 3; k++) {
        const ang = (k / 3) * Math.PI * 2 + Math.PI * 0.5;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        makeStrutBetween(
            `radar_feed_strut_${k + 1}`,
            [ca * L.rDish * 0.78, sa * L.rDish * 0.78, L.dishZ + 0.16 * S],
            [ca * L.rFeed * 0.55, sa * L.rFeed * 0.55, L.feedZ - 0.04 * S],
            [0.020 * S, 0.015 * S],
            matMetal,
            { embed: 0.02 * S, radialSeg: 8, parent: dishOffset }
        );
    }

    const feedGeo = makeLatheProfile([
        [0, -0.14 * S],
        [L.rFeed * 0.55, -0.14 * S],
        [L.rFeed * 0.95, -0.04 * S],
        [L.rFeed * 1.15, 0.02 * S],
        [L.rFeed * 0.85, 0.08 * S],
        [L.rFeed * 0.65, 0.14 * S],
        [0, 0.15 * S]
    ], 14);
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('radar_feed_horn', feedGeo, matBrass));
    feedHorn.position.set(0, 0, L.feedZ);
    dishOffset.add(feedHorn);
    feedGeo.dispose();

    const feedCore = makeMesh('radar_emitter_core', new THREE.SphereGeometry(0.052 * S, 10, 8), matBeacon, false);
    feedCore.position.set(0, 0, L.feedZ + 0.13 * S);
    const feedLens = makeMesh('radar_emitter_lens', new THREE.SphereGeometry(0.072 * S, 12, 10), matGlass, false);
    feedLens.position.set(0, 0, L.feedZ + 0.13 * S);
    dishOffset.add(feedCore, feedLens);

    // Optional Auxiliary Transponder Bar & Counterweight Pods
    if (L.hasAuxArray) {
        const barY = L.rDish * 0.72;
        const barZ = L.dishZ + 0.02 * S;
        makeStrutBetween(
            'radar_aux_mast',
            [0, L.rHub * 0.75, -0.02 * S],
            [0, barY + 0.14 * S, barZ],
            0.024 * S,
            matDarkIron,
            { embed: 0.02 * S, radialSeg: 8, parent: dishOffset }
        );
        const dipoleBar = markNamedPart(makeMesh(
            'radar_aux_dipole_bar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.075 * S, 0.085 * S, 0.016 * S, 2, smooth)),
            matTrim
        ));
        dipoleBar.position.set(0, barY + 0.14 * S, barZ);
        dishOffset.add(dipoleBar);

        const cwGeo = makeRoundedBox(0.12 * S, 0.16 * S, 0.20 * S, 0.022 * S, 2, smooth);
        for (const sx of [-1, 1]) {
            const cw = makeMesh(`radar_dish_counterweight_${sx > 0 ? 'l' : 'r'}`, cwGeo, matDarkIron);
            cw.position.set(sx * (L.rHub + 0.05 * S), -0.08 * S, -0.14 * S);
            dishOffset.add(cw);
        }
        cwGeo.dispose();
    }

    // 8. Telescoping Elevation Hydraulic Actuator (look_at_pair across pitch joint)
    buildTelescopingPiston(
        'elevation_piston',
        turretYawPivot, [0, 0.18 * S, 0.28 * S],
        dishOffset, [0, -0.24 * S, 0.04 * S],
        [0.036 * S, 0.022 * S],
        { cylinder: matDarkIron, rod: matMetal },
        { embed: 0.02 * S, maxStrokeRatio: 0.55 }
    );

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.41 * S, L.baseH + 0.14 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.41 * S, L.baseH + 0.14 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishOffset, [0, 0, L.feedZ + 0.18 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider(basePlinth, { name: 'col_radar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([coreColumn, platDeck], { name: 'col_radar_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_radar_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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