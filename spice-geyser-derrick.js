// Asset: spice_geyser_derrick | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Tapered 4-leg desert spice extraction derrick with rotary drill auger, flywheel, silo & gauges.

export const meta = {
    id: 'spice_geyser_derrick',
    name: 'Spice Geyser Derrick',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'resource_extractor'],
    sceneTags: ['derrick', 'spice', 'geyser', 'drill', 'extractor', 'industrial', 'scifi', 'desert'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'dune_brass', options: ['dune_brass', 'imperial_steel', 'canyon_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        hasSiloTank: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Dune Brass Extractor',
            values: { colorway: 'dune_brass', accentColor: '', towerHeight: 2.8, hasSiloTank: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Bore',
            values: { colorway: 'canyon_ochre', accentColor: '', towerHeight: 2.2, hasSiloTank: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Imperial Deep Derrick',
            values: { colorway: 'imperial_steel', accentColor: '', towerHeight: 3.4, hasSiloTank: true, hasValveWheel: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Active Geyser',
            values: { colorway: 'dune_brass', accentColor: '#FF9E2C', towerHeight: 3.0, hasSiloTank: true, hasValveWheel: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Canyon Bore Rig',
            values: { colorway: 'canyon_ochre', accentColor: '#00E5FF', towerHeight: 2.6, hasSiloTank: false, hasValveWheel: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'spice_harvester_crawler',
        'orbital_ore_refinery',
        'desert_moisture_vaporator',
        'planetary_cargo_pipe_hub'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['dune_brass', 'imperial_steel', 'canyon_ochre'], 'dune_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 2.2, 3.4, 2.8);
    const hasSiloTank = options.hasSiloTank !== undefined ? Boolean(options.hasSiloTank) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSiloTank, hasValveWheel, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        dune_brass: {
            primary: '#C48A47',
            housing: '#3E444E',
            brass: '#D9A74A',
            base: '#7E6B58',
            dark: '#282C34',
            glow: '#FF9E2C'
        },
        imperial_steel: {
            primary: '#5C6C7D',
            housing: '#353C46',
            brass: '#C4D0DC',
            base: '#686D76',
            dark: '#22262E',
            glow: '#00E5FF'
        },
        canyon_ochre: {
            primary: '#B85D3B',
            housing: '#443E3B',
            brass: '#DFB15B',
            base: '#8D6E56',
            dark: '#2B2624',
            glow: '#FF7B29'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.dune_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: (hasSiloTank ? 2.28 : 1.72) * S,
        baseH: 0.22 * S,
        baseD: 1.72 * S,
        deckW: 1.24 * S,
        deckH: 0.18 * S,
        deckD: 1.48 * S,
        deckY: 0.44 * S,
        towerH: towerHeight * S,
        legBotHalf: 0.50 * S,
        legTopHalf: 0.23 * S,
        rRotaryGear: 0.33 * S,
        rDrill: 0.055 * S,
        rFlywheel: 0.19 * S,
        rValve: 0.14 * S,
        rSilo: 0.21 * S,
        siloX: -0.86 * S,
        siloZ: -0.08 * S,
        siloH: 1.24 * S,
        gearboxY: 0.72 * S,
        gearboxZ: 0.56 * S
    });

    const matBase = makeMat('mat_derrick_base', 'stone_mineral', {
        color: pal.base, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matPrimary = makeMat('mat_derrick_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.46, metalness: 0.16, microKind: 'panel_lines'
    });
    const matHousing = makeMat('mat_derrick_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_derrick_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72
    });
    const matBrass = makeMat('mat_derrick_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorY = makeMat('mat_derrick_rotor_y', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matGearZ = makeMat('mat_derrick_gear_z', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGearX = makeMat('mat_derrick_gear_x', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matGlass = makeMat('mat_derrick_glass', 'glass_clear', {
        color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matSpiceGlow = makeMat('mat_derrick_spice_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.dune_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_derrick_base) matByName.mat_derrick_base.color.set(p.base);
        if (matByName.mat_derrick_primary) matByName.mat_derrick_primary.color.set(p.primary);
        if (matByName.mat_derrick_housing) matByName.mat_derrick_housing.color.set(p.housing);
        if (matByName.mat_derrick_dark) matByName.mat_derrick_dark.color.set(p.dark);
        for (const key of ['mat_derrick_brass', 'mat_derrick_rotor_y', 'mat_derrick_gear_z', 'mat_derrick_gear_x']) {
            if (matByName[key]) matByName[key].color.set(p.brass);
        }
        if (matByName.mat_derrick_spice_glow) {
            matByName.mat_derrick_spice_glow.color.set(g);
            setDayEmissive(matByName.mat_derrick_spice_glow, g, 0.38);
            setNightEmissive(matByName.mat_derrick_spice_glow, g, 1.55);
        }
    });

    // 1. Base Plinth & Geyser Wellhead Crater
    const basePlinth = markNamedPart(makeMesh(
        'derrick_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.4)),
        matBase
    ));
    basePlinth.position.set(hasSiloTank ? -0.18 * S : 0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const craterGeo = makeLatheProfile([
        [0, 0], [0.46 * S, 0], [0.42 * S, 0.10 * S], [0.34 * S, 0.16 * S],
        [0.24 * S, 0.16 * S], [0.22 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const wellheadCrater = markNamedPart(makeMesh('derrick_geyser_crater', craterGeo, matBase));
    wellheadCrater.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(wellheadCrater);
    craterGeo.dispose();

    const geyserCoreGeo = makeLatheProfile([
        [0, 0], [0.21 * S, 0], [0.19 * S, 0.06 * S], [0.10 * S, 0.09 * S], [0, 0.09 * S]
    ], 14);
    const geyserCore = markNamedPart(makeMesh('derrick_spice_fissure_core', geyserCoreGeo, matSpiceGlow, false));
    geyserCore.position.set(0, L.baseH + 0.055 * S, 0);
    animGroup.add(geyserCore);
    geyserCoreGeo.dispose();

    const anchorPadGeo = makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.016 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.055 * S, 0.045 * S, 0.055 * S, 0.01 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = sx * 0.62 * S;
            const pz = sz * 0.62 * S;
            const pad = makeMesh(`derrick_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPadGeo, matDark);
            pad.position.set(px, L.baseH + 0.03 * S, pz);
            animGroup.add(pad);

            const bolt = makeMesh(`derrick_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(px, L.baseH + 0.075 * S, pz);
            animGroup.add(bolt);

            makeStrutBetween(
                `derrick_deck_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [px * 0.86, L.baseH + 0.02 * S, pz * 0.86],
                [sx * 0.50 * S, L.deckY, sz * 0.56 * S],
                [0.075 * S, 0.065 * S],
                matHousing,
                { embed: 0.03 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    anchorPadGeo.dispose();
    boltGeo.dispose();

    // 2. Rig Floor Deck & Wellhead Collar
    const deckSlab = markNamedPart(makeMesh(
        'derrick_rig_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.028 * S, 2, 2.55)),
        matHousing
    ));
    deckSlab.position.set(0, L.deckY, 0);
    animGroup.add(deckSlab);

    const matStencil = makeCanvasDecal('mat_derrick_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 56, 0);
            ctx2d.lineTo(i * 56 + 24, 0);
            ctx2d.lineTo(i * 56 + 4, 24);
            ctx2d.lineTo(i * 56 - 20, 24);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SPICE RIG-09', w * 0.5, h * 0.72, w * 0.84);
    }, { width: 512, height: 128, roughness: 0.55, metalness: 0.08 });
    mountSurfaceDecal('derrick_front_stencil', deckSlab, matStencil, [0.68 * S, 0.13 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const collarGeo = makeLatheProfile([
        [0, 0], [0.39 * S, 0], [0.39 * S, 0.055 * S], [0.35 * S, 0.085 * S], [0, 0.085 * S]
    ], 16);
    const wellCollar = markNamedPart(makeMesh('derrick_wellhead_collar', collarGeo, matDark));
    wellCollar.position.set(0, L.deckY + L.deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(wellCollar);
    collarGeo.dispose();

    // 3. Tapered 4-Legged Lattice Tower & Crown Block
    const legTopY = L.towerH - 0.16 * S;
    const legBotY = L.deckY + L.deckH * 0.45;
    const evalLegHalf = (y) => {
        const t = (y - legBotY) / Math.max(0.01, legTopY - legBotY);
        return L.legBotHalf + (L.legTopHalf - L.legBotHalf) * t;
    };

    const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let i = 0; i < 4; i++) {
        const [sx, sz] = corners[i];
        makeStrutBetween(
            `derrick_tower_leg_${i + 1}`,
            [sx * L.legBotHalf, legBotY, sz * L.legBotHalf],
            [sx * L.legTopHalf, legTopY, sz * L.legTopHalf],
            [0.052 * S, 0.038 * S],
            matPrimary,
            { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
        );
    }

    const girtFracs = [0.34, 0.68];
    const girtYs = [legBotY, ...girtFracs.map((f) => legBotY + (legTopY - legBotY) * f), legTopY];
    for (let g = 1; g <= girtFracs.length; g++) {
        const gy = girtYs[g];
        const hw = evalLegHalf(gy);
        for (let i = 0; i < 4; i++) {
            const [ax, az] = corners[i];
            const [bx, bz] = corners[(i + 1) % 4];
            makeStrutBetween(
                `derrick_girt_${g}_${i + 1}`,
                [ax * hw, gy, az * hw],
                [bx * hw, gy, bz * hw],
                0.026 * S,
                matHousing,
                { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Cross X-bracing (radial +/- offset prevents coplanar center intersection Z-fighting)
    for (let b = 0; b < girtYs.length - 1; b++) {
        const y0 = girtYs[b] + 0.04 * S;
        const y1 = girtYs[b + 1] - 0.04 * S;
        const hw0 = evalLegHalf(y0);
        const hw1 = evalLegHalf(y1);
        for (let i = 0; i < 4; i++) {
            const [ax, az] = corners[i];
            const [bx, bz] = corners[(i + 1) % 4];
            const nx = (ax === bx) ? ax : 0;
            const nz = (az === bz) ? az : 0;
            const off = 0.010 * S;
            makeStrutBetween(
                `derrick_xbrace_a_${b + 1}_${i + 1}`,
                [ax * hw0 + nx * off, y0, az * hw0 + nz * off],
                [bx * hw1 + nx * off, y1, bz * hw1 + nz * off],
                0.017 * S,
                matDark,
                { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
            );
            makeStrutBetween(
                `derrick_xbrace_b_${b + 1}_${i + 1}`,
                [bx * hw0 - nx * off, y0, bz * hw0 - nz * off],
                [ax * hw1 - nx * off, y1, az * hw1 - nz * off],
                0.017 * S,
                matDark,
                { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Crown Block & Top Pulley Sheaves
    const crownBlock = markNamedPart(makeMesh(
        'derrick_crown_block',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.20 * S, 0.62 * S, 0.028 * S, 2, 2.5)),
        matHousing
    ));
    crownBlock.position.set(0, L.towerH - 0.08 * S, 0);
    animGroup.add(crownBlock);

    const sheaveGeo = makeLatheProfile([
        [0, -0.035 * S], [0.13 * S, -0.035 * S], [0.14 * S, -0.02 * S],
        [0.11 * S, 0], [0.14 * S, 0.02 * S], [0.13 * S, 0.035 * S], [0, 0.035 * S]
    ], 14);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const sheave = makeMesh(`derrick_crown_sheave_${sx > 0 ? 'l' : 'r'}`, sheaveGeo, matBrass);
        sheave.position.set(sx * 0.14 * S, L.towerH + 0.07 * S, 0);
        animGroup.add(sheave);
    }
    sheaveGeo.dispose();

    const crownArch = makeMesh(
        'derrick_crown_arch',
        makeRoundedBox(0.46 * S, 0.06 * S, 0.16 * S, 0.015 * S, 1, 2.5),
        matPrimary
    );
    crownArch.position.set(0, L.towerH + 0.17 * S, 0);
    animGroup.add(crownArch);

    // Asymmetric Top Status Beacon Mast (+X corner of crown)
    const mastPole = makeMesh(
        'derrick_beacon_mast',
        makeLatheProfile([[0, 0], [0.028 * S, 0], [0.022 * S, 0.34 * S], [0, 0.34 * S]], 10),
        matHousing
    );
    mastPole.position.set(0.24 * S, L.towerH + 0.01 * S, -0.18 * S);
    animGroup.add(mastPole);

    const beaconOrb = markNamedPart(makeMesh(
        'derrick_status_beacon',
        new THREE.SphereGeometry(0.058 * S, 12, 10),
        matSpiceGlow,
        false
    ));
    beaconOrb.position.set(0.24 * S, L.towerH + 0.38 * S, -0.18 * S);
    animGroup.add(beaconOrb);

    // 4. Primary Rotary Mechanism: rotor_pivot (Rotary Table Gear + Drill String + Auger)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.deckY + L.deckH * 0.5 + 0.07 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotaryGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rRotaryGear, L.rRotaryGear * 0.82, 0.45),
        0.08 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    rotorPivot.add(markNamedPart(makeMesh('derrick_rotary_table_gear', rotaryGearGeo, matRotorY)));
    rotaryGearGeo.dispose();

    const shaftBottomY = -(L.deckY + L.deckH * 0.5 + 0.07 * S) + (L.baseH + 0.06 * S);
    const shaftTopY = (L.towerH - 0.14 * S) - (L.deckY + L.deckH * 0.5 + 0.07 * S);
    const drillShaftGeo = makeLatheProfile([
        [0, shaftBottomY],
        [0.03 * S, shaftBottomY],
        [0.085 * S, shaftBottomY + 0.14 * S],
        [L.rDrill, shaftBottomY + 0.22 * S],
        [L.rDrill, shaftTopY - 0.12 * S],
        [0.105 * S, shaftTopY - 0.08 * S],
        [0.105 * S, shaftTopY],
        [0, shaftTopY]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('derrick_drill_string', drillShaftGeo, matRotorY)));
    drillShaftGeo.dispose();

    // 3 Symmetrical Auger Vanes (120 deg apart, centered on local Y axis)
    const vaneGeo = makeRoundedBox(0.14 * S, 0.22 * S, 0.026 * S, 0.008 * S, 1, 2.4);
    for (let k = 0; k < 3; k++) {
        const ang = (k * Math.PI * 2) / 3;
        const vane = makeMesh(`derrick_auger_vane_${k + 1}`, vaneGeo, matHousing);
        vane.position.set(Math.cos(ang) * 0.10 * S, shaftBottomY + 0.24 * S, Math.sin(ang) * 0.10 * S);
        vane.rotation.set(0.28, -ang, 0);
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 5. Front Gearbox Housing, Pressure Gauge & Drive Flywheel (gear_pivot)
    const gearboxHousing = markNamedPart(makeMesh(
        'derrick_drive_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.44 * S, 0.34 * S, 0.032 * S, 2, 2.55)),
        matPrimary
    ));
    gearboxHousing.position.set(0, L.gearboxY, L.gearboxZ);
    animGroup.add(gearboxHousing);

    const matGauge = makeCanvasDecal('mat_derrick_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('derrick_pressure_gauge', gearboxHousing, matGauge, [0.19 * S, 0.19 * S], {
        face: '+z', shape: 'circle', offsetUV: [0.18 * S, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.102 * S, 0.014 * S, 8, 16);
    const gaugeRim = makeMesh('derrick_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeRim.position.set(0.18 * S, L.gearboxY + 0.04 * S, L.gearboxZ + 0.175 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.18 * S, L.gearboxY + 0.02 * S, L.gearboxZ + 0.21 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const flywheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rFlywheel, L.rFlywheel * 0.78, 0.44),
        0.075 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('derrick_drive_flywheel', flywheelGeo, matGearZ)));
    flywheelGeo.dispose();

    const fwHubGeo = makeLatheProfile([[0, -0.07 * S], [0.068 * S, -0.07 * S], [0.068 * S, 0.06 * S], [0, 0.06 * S]], 12);
    fwHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('derrick_flywheel_hub', fwHubGeo, matHousing));
    fwHubGeo.dispose();

    // 6. Rear Cooling Manifold & Exhaust Stacks (back_34 & top_down polish)
    const rearPanel = makeMesh(
        'derrick_rear_radiator_bay',
        makeRecessedPanel(0.76 * S, 0.42 * S, 0.18 * S, 0.06 * S, 0.06 * S, 0.015 * S, { upAxis: '-z' }),
        matHousing
    );
    rearPanel.position.set(0, L.deckY + 0.28 * S, -0.58 * S);
    animGroup.add(rearPanel);

    const finGeo = makeRoundedBox(0.60 * S, 0.026 * S, 0.05 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`derrick_rear_fin_${f + 1}`, finGeo, matDark);
        fin.position.set(0, L.deckY + 0.16 * S + f * 0.08 * S, -0.65 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const stackGeo = makeLatheProfile([
        [0, 0], [0.075 * S, 0], [0.065 * S, 0.56 * S], [0.092 * S, 0.60 * S],
        [0.092 * S, 0.65 * S], [0.052 * S, 0.65 * S], [0.052 * S, 0.58 * S], [0, 0.58 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const stack = makeMesh(`derrick_exhaust_stack_${sx > 0 ? 'l' : 'r'}`, stackGeo, matDark);
        stack.position.set(sx * 0.26 * S, L.deckY + 0.46 * S, -0.56 * S);
        animGroup.add(stack);
    }
    stackGeo.dispose();

    // 7. Standard Flanged Pipe Ports (port_a on +X, port_b on -Z)
    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S],
        [0.125 * S, 0.04 * S], [0.125 * S, 0.18 * S], [0.085 * S, 0.18 * S]
    ], 14);
    const portA = markNamedPart(makeMesh('derrick_pipe_flange_a', flangeGeo, matHousing));
    portA.rotation.z = -Math.PI * 0.5;
    portA.position.set(L.deckW * 0.5 - 0.02 * S, L.deckY, -0.10 * S);
    animGroup.add(portA);

    const portB = markNamedPart(makeMesh('derrick_pipe_flange_b', flangeGeo, matHousing));
    portB.rotation.x = -Math.PI * 0.5;
    portB.position.set(0, L.deckY, -L.deckD * 0.5 + 0.02 * S);
    animGroup.add(portB);
    flangeGeo.dispose();

    // 8. Optional Pressure Valve Wheel on +X Manifold (hasValveWheel)
    if (hasValveWheel) {
        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [L.deckW * 0.5 + 0.12 * S, L.deckY + 0.22 * S, 0.26 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 16);
        valveRimGeo.rotateY(Math.PI * 0.5);
        valvePivot.add(makeMesh('derrick_valve_rim', valveRimGeo, matGearX));
        valveRimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.022 * S, L.rValve * 1.9, 0.022 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('derrick_valve_spoke_1', spokeGeo, matHousing);
        const sp2 = makeMesh('derrick_valve_spoke_2', spokeGeo, matHousing);
        sp2.rotation.x = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();

        makeStrutBetween(
            'derrick_valve_stem',
            [L.deckW * 0.5 - 0.05 * S, L.deckY + 0.22 * S, 0.26 * S],
            [L.deckW * 0.5 + 0.12 * S, L.deckY + 0.22 * S, 0.26 * S],
            0.032 * S,
            matDark,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 9. Optional Asymmetric Side Spice Slurry Silo Tank & Transfer Pipe (hasSiloTank)
    let siloTank = null;
    if (hasSiloTank) {
        const siloBotY = L.baseH + 0.18 * S;
        const siloGeo = makeLatheProfile([
            [0, 0],
            [L.rSilo * 0.72, 0.04 * S],
            [L.rSilo, 0.14 * S],
            [L.rSilo, L.siloH - 0.14 * S],
            [L.rSilo * 0.72, L.siloH - 0.04 * S],
            [0, L.siloH]
        ], 16);
        siloTank = markNamedPart(makeMesh('derrick_spice_silo_tank', bakeConvexEdgeHighlight(siloGeo), matPrimary));
        siloTank.position.set(L.siloX, siloBotY, L.siloZ);
        animGroup.add(siloTank);
        siloGeo.dispose();

        const bandGeo = new THREE.TorusGeometry(L.rSilo + 0.012 * S, 0.018 * S, 8, 18);
        bandGeo.rotateX(Math.PI * 0.5);
        for (const frac of [0.22, 0.78]) {
            const band = makeMesh(`derrick_silo_band_${frac > 0.5 ? 'top' : 'bot'}`, bandGeo, matBrass);
            band.position.set(L.siloX, siloBotY + L.siloH * frac, L.siloZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        // Sight-glass tube & glowing spice column on +Z face of silo
        const glassTubeGeo = makeLatheProfile([
            [0, 0], [0.046 * S, 0], [0.046 * S, 0.54 * S], [0, 0.54 * S]
        ], 12);
        const sightGlass = makeMesh('derrick_silo_sight_glass', glassTubeGeo, matGlass, false);
        sightGlass.position.set(L.siloX, siloBotY + 0.34 * S, L.siloZ + L.rSilo + 0.02 * S);
        animGroup.add(sightGlass);
        glassTubeGeo.dispose();

        const spiceColGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.028 * S, 0.42 * S], [0, 0.42 * S]
        ], 10);
        const spiceCol = makeMesh('derrick_silo_spice_level', spiceColGeo, matSpiceGlow, false);
        spiceCol.position.set(L.siloX, siloBotY + 0.36 * S, L.siloZ + L.rSilo + 0.02 * S);
        animGroup.add(spiceCol);
        spiceColGeo.dispose();

        for (let legIdx = 0; legIdx < 3; legIdx++) {
            const ang = (legIdx * Math.PI * 2) / 3 + Math.PI / 6;
            makeStrutBetween(
                `derrick_silo_leg_${legIdx + 1}`,
                [L.siloX + Math.cos(ang) * 0.22 * S, L.baseH - 0.02 * S, L.siloZ + Math.sin(ang) * 0.22 * S],
                [L.siloX + Math.cos(ang) * 0.14 * S, siloBotY + 0.12 * S, L.siloZ + Math.sin(ang) * 0.14 * S],
                0.032 * S,
                matDark,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }

        // Curved overhead spice transfer conduit from deck collar to silo top dome
        const pipePts = [
            [-0.24 * S, L.deckY + 0.14 * S, L.siloZ],
            [-0.48 * S, L.deckY + 0.56 * S, L.siloZ],
            [-0.64 * S, siloBotY + L.siloH + 0.16 * S, L.siloZ],
            [L.siloX, siloBotY + L.siloH + 0.12 * S, L.siloZ],
            [L.siloX, siloBotY + L.siloH - 0.04 * S, L.siloZ]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.048 * S, 18, 10, { profile: 'round', capEnds: true });
        animGroup.add(markNamedPart(makeMesh('derrick_transfer_pipe', pipeGeo, matHousing)));
        pipeGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.deckW * 0.5 + 0.16 * S, L.deckY, -0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.deckY, -L.deckD * 0.5 - 0.16 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [0.26 * S, L.deckY + 1.12 * S, -0.56 * S], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([basePlinth, deckSlab, gearboxHousing], { name: 'col_derrick_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([crownBlock, rotorPivot], { name: 'col_derrick_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (siloTank) {
        addAutoCollider(siloTank, { name: 'col_spice_silo', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    }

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