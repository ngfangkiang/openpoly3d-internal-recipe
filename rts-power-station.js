// Asset: rts_power_station | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center
// Chunky vinyl-chibi RTS power station with spinning cooling turbines, central plasma core, and asymmetric transformer yard.

export const meta = {
    id: 'rts_power_station',
    name: 'RTS Power Station',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'rotary_turbine', 'night_windows', 'equippable_sockets', 'power_conduit'],
    sceneTags: ['rts', 'building', 'power_station', 'generator', 'reactor', 'scifi', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'steel_cobalt', options: ['steel_cobalt', 'crimson_syndicate', 'olive_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.8, min: 4.2, max: 5.4, step: 0.3 },
        coolingStackCount: { type: 'select', group: 'structure', default: 'dual', options: ['single', 'dual'] },
        hasTransformerYard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cobalt Dual Reactor',
            values: { colorway: 'steel_cobalt', accentColor: '', footprintWidth: 4.8, coolingStackCount: 'dual', hasTransformerYard: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Relay Pod',
            values: { colorway: 'steel_cobalt', accentColor: '', footprintWidth: 4.2, coolingStackCount: 'single', hasTransformerYard: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Vanguard Heavy Grid',
            values: { colorway: 'olive_vanguard', accentColor: '', footprintWidth: 5.4, coolingStackCount: 'dual', hasTransformerYard: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Syndicate Night Overdrive',
            values: { colorway: 'crimson_syndicate', accentColor: '#FF9E2C', footprintWidth: 5.1, coolingStackCount: 'dual', hasTransformerYard: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Single-Stack Substation',
            values: { colorway: 'olive_vanguard', accentColor: '#00E5FF', footprintWidth: 4.5, coolingStackCount: 'single', hasTransformerYard: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_barracks_bunker', 'rts_radar_array', 'rts_plasma_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, mountPivotAtLocal,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['steel_cobalt', 'crimson_syndicate', 'olive_vanguard'], 'steel_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.2, 5.4, 4.8);
    const coolingStackCount = pick(options.coolingStackCount, ['single', 'dual'], 'dual');
    const hasTransformerYard = options.hasTransformerYard !== undefined ? Boolean(options.hasTransformerYard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, coolingStackCount, hasTransformerYard, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        steel_cobalt: { concrete: '#8E97A4', armor: '#46505E', faction: '#2F6FD6', steel: '#B4C0CC', energy: '#00E5FF', beacon: '#FF9E2C' },
        crimson_syndicate: { concrete: '#8A8588', armor: '#3D3A42', faction: '#C93B4B', steel: '#B0B6BE', energy: '#FF5A36', beacon: '#FF9E2C' },
        olive_vanguard: { concrete: '#8C9184', armor: '#474F44', faction: '#4D7A48', steel: '#B2B8AE', energy: '#7CE84B', beacon: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.steel_cobalt;
    const energyHex = resolveHex(accentColor, pal.energy);

    const wallTaper = 0.92;
    const plinthBaseH = 0.24 * S;
    const plinthUpperH = 0.16 * S;
    const plinthTopY = plinthBaseH + plinthUpperH - 0.02 * S;
    const wallW = footprintWidth * 0.78 * S;
    const wallH = 2.05 * S;
    const wallD = 3.25 * S;
    const wallBaseY = plinthTopY - 0.03 * S;
    const roofTopY = wallBaseY + wallH + 0.16 * S;
    const yardExtraW = hasTransformerYard ? 1.05 * S : 0.0;

    const L = strictLayout({
        S,
        wallTaper,
        plinthW: (footprintWidth + 1.15) * S + yardExtraW * 0.55,
        plinthH: plinthBaseH,
        plinthD: 4.55 * S,
        plinthUpperW: (footprintWidth + 0.68) * S + yardExtraW * 0.45,
        plinthUpperH,
        plinthUpperD: 4.08 * S,
        plinthTopY,
        wallW,
        wallH,
        wallD,
        wallBaseY,
        roofTopY,
        hallOffsetX: hasTransformerYard ? -0.34 * S : 0.0,
        rStackBot: (coolingStackCount === 'dual' ? 0.72 : 0.86) * S,
        rStackWaist: (coolingStackCount === 'dual' ? 0.52 : 0.62) * S,
        rStackTop: (coolingStackCount === 'dual' ? 0.58 : 0.68) * S,
        stackH: (coolingStackCount === 'dual' ? 1.88 : 2.12) * S,
        stackSpreadX: (footprintWidth * 0.23) * S,
        stackZ: -0.58 * S,
        rCore: 0.44 * S,
        coreY: roofTopY + 0.72 * S,
        coreZ: 0.62 * S,
        portX: wallW * 0.28,
        portY: wallBaseY + 0.78 * S
    });

    const matConcrete = makeMat('mat_rts_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matHall = makeMat('mat_rts_hall', 'primary_surface', {
        color: pal.concrete, roughness: 0.78, metalness: 0.06, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matArmor = makeMat('mat_rts_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.54, metalness: 0.24, microKind: 'panel_lines'
    });
    const matFaction = makeMat('mat_rts_faction', 'cloth_accent', {
        color: pal.faction, roughness: 0.44, metalness: 0.14
    });
    const matSteel = makeMat('mat_rts_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_rts_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.86
    });
    const matDarkIron = makeMat('mat_rts_iron', 'metal_hardware', {
        color: '#343B44', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matCeramic = makeMat('mat_rts_ceramic', 'stone_mineral', {
        color: '#D9DFEA', roughness: 0.36, metalness: 0.04
    });
    const matGlass = makeMat('mat_rts_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.36,
        depthWrite: false, side: THREE.FrontSide
    });
    const matEnergy = makeMat('mat_rts_energy', 'emissive_core', {
        color: energyHex, roughness: 0.16, metalness: 0.06,
        emissive: energyHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: energyHex, dayEmissiveIntensity: 0.48,
        nightEmissive: energyHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matBeacon = makeMat('mat_rts_beacon', 'emissive_core', {
        color: pal.beacon, roughness: 0.18, metalness: 0.04,
        emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: pal.beacon, dayEmissiveIntensity: 0.32,
        nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    registerMaterialEffect(matEnergy, { pulseHz: 0.9, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.steel_cobalt;
        const g = rHex(applied.accentColor, p.energy);
        if (matByName.mat_rts_concrete) matByName.mat_rts_concrete.color.set(p.concrete);
        if (matByName.mat_rts_hall) matByName.mat_rts_hall.color.set(p.concrete);
        if (matByName.mat_rts_armor) matByName.mat_rts_armor.color.set(p.armor);
        if (matByName.mat_rts_faction) matByName.mat_rts_faction.color.set(p.faction);
        if (matByName.mat_rts_steel) matByName.mat_rts_steel.color.set(p.steel);
        if (matByName.mat_rts_energy) {
            matByName.mat_rts_energy.color.set(g);
            setDayEmissive(matByName.mat_rts_energy, g, 0.48);
            setNightEmissive(matByName.mat_rts_energy, g, 1.55);
        }
        if (matByName.mat_rts_beacon) {
            matByName.mat_rts_beacon.color.set(p.beacon);
            setDayEmissive(matByName.mat_rts_beacon, p.beacon, 0.32);
            setNightEmissive(matByName.mat_rts_beacon, p.beacon, 1.45);
        }
    });

    // --- 1. Stepped Reinforced Concrete Plinth ---
    const plinthBase = markNamedPart(makeMesh('power_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matConcrete));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthUpper = markNamedPart(makeMesh('power_plinth_upper', makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.06 * S, 2, 2.45), matArmor));
    plinthUpper.position.set(0, L.plinthH + L.plinthUpperH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthUpper);

    const rampZ = Math.min(L.plinthD * 0.5 - 0.38 * S, L.wallD * 0.5 + 0.34 * S);
    const entryRamp = makeMesh('power_entry_ramp', makeRoundedBox(1.38 * S, 0.14 * S, 0.62 * S, 0.03 * S, 2, 2.45, 0.90), matConcrete);
    entryRamp.position.set(L.hallOffsetX, L.plinthH + 0.04 * S, rampZ);
    animGroup.add(entryRamp);

    // --- 2. Main Armored Generator Hall ---
    const hallMesh = markNamedPart(makeMesh('reactor_hall_body', makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.08 * S, 2, 2.38, L.wallTaper), matHall));
    hallMesh.position.set(L.hallOffsetX, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(hallMesh);

    const hallDado = makeMesh('reactor_hall_dado', makeRoundedBox(L.wallW + 0.12 * S, 0.48 * S, L.wallD + 0.12 * S, 0.05 * S, 2, 2.5), matArmor);
    hallDado.position.set(L.hallOffsetX, L.wallBaseY + 0.24 * S, 0);
    animGroup.add(hallDado);

    const roofFascia = markNamedPart(makeMesh('reactor_roof_fascia', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.96 + 0.18 * S, 0.22 * S, L.wallD * 0.96 + 0.18 * S, 0.04 * S, 2, 2.45)), matFaction));
    roofFascia.position.set(L.hallOffsetX, L.wallBaseY + L.wallH - 0.04 * S, 0);
    animGroup.add(roofFascia);

    const roofDeck = makeMesh('reactor_roof_deck', makeRoundedBox(L.wallW * 0.90, 0.14 * S, L.wallD * 0.90, 0.04 * S, 2, 2.5), matArmor);
    roofDeck.position.set(L.hallOffsetX, L.wallBaseY + L.wallH + 0.09 * S, 0);
    animGroup.add(roofDeck);

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.wallH + 0.04 * S, 0.34 * S, 0.04 * S, 2, 2.45, 0.86));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`hall_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matArmor);
            b.position.set(L.hallOffsetX + sx * (L.wallW * 0.47), L.wallBaseY + L.wallH * 0.5, sz * (L.wallD * 0.47));
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // --- 3. Front Facade (+Z): Recessed Blast Door, Lintel Decal & Viewports ---
    const doorH = 1.32 * S;
    const doorBotY = L.wallBaseY + 0.04 * S;
    const zFrontAtDoorBot = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((doorBotY - L.wallBaseY) / L.wallH));
    const doorBayD = 0.32 * S;
    const doorRecessD = 0.20 * S;
    const doorBayZ = zFrontAtDoorBot + doorBayD * 0.5 - (doorBayD - doorRecessD) + 0.04 * S;

    const blastDoorBay = markNamedPart(makeMesh('blast_door_bay', makeRecessedPanel(1.24 * S, doorH, doorBayD, 0.14 * S, doorRecessD, 0.02 * S, { upAxis: '+z' }), matArmor));
    blastDoorBay.position.set(L.hallOffsetX, doorBotY + doorH * 0.5, doorBayZ);
    animGroup.add(blastDoorBay);

    const blastDoorLeaf = makeMesh('blast_door_leaf', makeRoundedBox(0.92 * S, doorH - 0.22 * S, 0.08 * S, 0.02 * S, 1, 2.5), matSteel);
    blastDoorLeaf.position.set(L.hallOffsetX, doorBotY + doorH * 0.5, doorBayZ - 0.02 * S);
    animGroup.add(blastDoorLeaf);

    const doorBarGeo = makeRoundedBox(0.84 * S, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    for (const [bi, dy] of [[1, 0.22 * S], [2, -0.22 * S]]) {
        const bar = makeMesh(`blast_door_bar_${bi}`, doorBarGeo, matDarkIron);
        bar.position.set(L.hallOffsetX, doorBotY + doorH * 0.5 + dy, doorBayZ + 0.03 * S);
        animGroup.add(bar);
    }
    doorBarGeo.dispose();

    const lintelPlate = makeMesh('front_lintel_plate', makeRoundedBox(1.36 * S, 0.42 * S, 0.16 * S, 0.025 * S, 2, 2.5), matArmor);
    lintelPlate.position.set(L.hallOffsetX, doorBotY + doorH + 0.22 * S, zFrontAtDoorBot + 0.06 * S);
    animGroup.add(lintelPlate);

    const signDecalMat = makeCanvasDecal('mat_rts_power_sign', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: '#222831', primaryColor: pal.faction, accentColor: energyHex });
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(w * 0.10, h * 0.18, w * 0.80, h * 0.64);
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = Math.max(4, h * 0.035);
        ctx2d.strokeRect(w * 0.10, h * 0.18, w * 0.80, h * 0.64);
        ctx2d.fillStyle = energyHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.24, h * 0.28);
        ctx2d.lineTo(w * 0.17, h * 0.54);
        ctx2d.lineTo(w * 0.23, h * 0.54);
        ctx2d.lineTo(w * 0.19, h * 0.74);
        ctx2d.lineTo(w * 0.30, h * 0.46);
        ctx2d.lineTo(w * 0.24, h * 0.46);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PWR-01', w * 0.35, h * 0.52, w * 0.50);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.16, dayEmissive: energyHex, dayEmissiveIntensity: 0.14, nightEmissive: energyHex, nightEmissiveIntensity: 0.65 });

    mountSurfaceDecal('power_lintel_sign', lintelPlate, signDecalMat, [1.14 * S, 0.32 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const vpY = L.wallBaseY + 1.18 * S;
    const zFrontAtVp = L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((vpY - 0.32 * S - L.wallBaseY) / L.wallH));
    const vpFrameGeo = makeRecessedPanel(0.68 * S, 0.58 * S, 0.18 * S, 0.08 * S, 0.10 * S, 0.015 * S, { upAxis: '+z' });
    const vpGlowGeo = makeRoundedBox(0.48 * S, 0.38 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const sgn of [-1, 1]) {
        const vx = L.hallOffsetX + sgn * (L.wallW * 0.33);
        const vf = makeMesh(`front_viewport_frame_${sgn > 0 ? 'l' : 'r'}`, vpFrameGeo, matArmor);
        vf.position.set(vx, vpY, zFrontAtVp + 0.07 * S);
        const vg = makeMesh(`front_viewport_glow_${sgn > 0 ? 'l' : 'r'}`, vpGlowGeo, matEnergy, false);
        vg.position.set(vx, vpY, zFrontAtVp + 0.06 * S);
        animGroup.add(vf, vg);
    }
    vpFrameGeo.dispose();
    vpGlowGeo.dispose();

    // --- 4. Central Plasma Reactor Core (`core_pivot`) ---
    const cradlePts = [
        [0, 0],
        [L.rCore * 1.48, 0],
        [L.rCore * 1.42, 0.22 * S],
        [L.rCore * 1.24, 0.34 * S],
        [L.rCore * 0.92, 0.34 * S],
        [L.rCore * 0.84, 0.14 * S],
        [0, 0.14 * S]
    ];
    const reactorCradle = markNamedPart(makeMesh('reactor_core_cradle', makeLatheProfile(cradlePts, 20), matArmor));
    reactorCradle.position.set(L.hallOffsetX, L.roofTopY - 0.03 * S, L.coreZ);
    animGroup.add(reactorCradle);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.hallOffsetX, L.coreY, L.coreZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
    });

    const coreOrbPts = [
        [0, -L.rCore * 0.85],
        [L.rCore * 0.56, -L.rCore * 0.66],
        [L.rCore * 0.82, -L.rCore * 0.22],
        [L.rCore * 0.82, L.rCore * 0.22],
        [L.rCore * 0.56, L.rCore * 0.66],
        [0, L.rCore * 0.85]
    ];
    const coreOrb = markNamedPart(makeMesh('reactor_energy_orb', makeLatheProfile(coreOrbPts, 18), matEnergy, false));
    corePivot.add(coreOrb);

    const ringPts = [];
    const rRing = L.rCore * 1.06;
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ringPts.push([Math.cos(a) * rRing, 0, Math.sin(a) * rRing]);
    }
    const coreRingGeo = makeTaperedTube(ringPts, 0.042 * S, 18, 8, { closed: true });
    for (const [ri, rx, rz] of [[1, 0.35, 0.22], [2, -0.35, 0.22], [3, 0.0, -0.45]]) {
        const ring = makeMesh(`reactor_core_ring_${ri}`, coreRingGeo, matBrass);
        ring.rotation.set(rx, 0, rz);
        corePivot.add(ring);
    }
    coreRingGeo.dispose();

    const domePts = [
        [0, -0.02 * S],
        [L.rCore * 1.24, -0.02 * S],
        [L.rCore * 1.24, 0.42 * S],
        [L.rCore * 1.10, 0.82 * S],
        [L.rCore * 0.72, 1.08 * S],
        [0, 1.16 * S]
    ];
    const glassDome = markNamedPart(makeMesh('reactor_glass_dome', makeLatheProfile(domePts, 20), matGlass, false));
    glassDome.position.set(L.hallOffsetX, L.roofTopY + 0.24 * S, L.coreZ);
    animGroup.add(glassDome);

    // --- 5. Hyperbolic Cooling Stack(s) & Spinning Turbines (`rotor_pivot`) ---
    const stackColliderNodes = [];
    const stackConfigs = coolingStackCount === 'dual'
        ? [
            { tag: 'l', x: L.hallOffsetX + L.stackSpreadX, pivotName: 'rotor_pivot', rpm: 42 },
            { tag: 'r', x: L.hallOffsetX - L.stackSpreadX, pivotName: 'rotor_aux_pivot', rpm: -42 }
        ]
        : [
            { tag: 'main', x: L.hallOffsetX - L.wallW * 0.16, pivotName: 'rotor_pivot', rpm: 42 }
        ];

    const stackPts = [
        [0, 0],
        [L.rStackBot * 1.06, 0],
        [L.rStackBot, 0.18 * S],
        [L.rStackWaist * 1.08, L.stackH * 0.44],
        [L.rStackWaist, L.stackH * 0.70],
        [L.rStackTop, L.stackH * 0.94],
        [L.rStackTop * 1.05, L.stackH],
        [L.rStackTop * 0.86, L.stackH],
        [L.rStackTop * 0.82, L.stackH * 0.74],
        [0, L.stackH * 0.74]
    ];
    const stackGeo = makeLatheProfile(stackPts, 22);
    const bandPts = [
        [0, 0],
        [L.rStackWaist * 1.06, 0],
        [L.rStackWaist * 1.06, 0.24 * S],
        [0, 0.24 * S]
    ];
    const bandGeo = makeLatheProfile(bandPts, 20);
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.stackH * 0.82, 0.16 * S, 0.02 * S, 1, 2.5));
    const hubPts = [
        [0, -0.08 * S],
        [0.14 * S, -0.06 * S],
        [0.13 * S, 0.08 * S],
        [0, 0.14 * S]
    ];
    const hubGeo = makeLatheProfile(hubPts, 12);
    const bladeLen = L.rStackTop * 0.74;
    const bladeGeo = makeRoundedBox(0.14 * S, 0.032 * S, bladeLen, 0.01 * S, 1, 2.5);

    for (const sc of stackConfigs) {
        const stackBaseY = L.roofTopY - 0.06 * S;
        const stackMesh = markNamedPart(makeMesh(`cooling_stack_${sc.tag}`, stackGeo, matConcrete));
        stackMesh.position.set(sc.x, stackBaseY, L.stackZ);
        animGroup.add(stackMesh);
        stackColliderNodes.push(stackMesh);

        const stripeBand = makeMesh(`cooling_stripe_${sc.tag}`, bandGeo, matFaction);
        stripeBand.position.set(sc.x, stackBaseY + L.stackH * 0.58, L.stackZ);
        animGroup.add(stripeBand);

        for (let r = 0; r < 6; r++) {
            const ang = (r / 6) * Math.PI * 2;
            const rRib = L.rStackBot * 0.88;
            const rib = makeMesh(`stack_rib_${sc.tag}_${r + 1}`, ribGeo, matArmor);
            rib.position.set(sc.x + Math.cos(ang) * rRib, stackBaseY + L.stackH * 0.42, L.stackZ + Math.sin(ang) * rRib);
            rib.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(rib);
        }

        const rotorPivot = mountPivotAtLocal(sc.pivotName, animGroup, [sc.x, stackBaseY + L.stackH * 0.84, L.stackZ], {
            role: 'turbine_rotor',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: sc.rpm, spinAxis: 'y' }
        });

        const hub = makeMesh(`turbine_hub_${sc.tag}`, hubGeo, matBrass);
        rotorPivot.add(hub);

        for (let b = 0; b < 6; b++) {
            const ang = (b / 6) * Math.PI * 2;
            const blade = makeMesh(`turbine_blade_${sc.tag}_${b + 1}`, bladeGeo, matSteel);
            const midR = bladeLen * 0.5 + 0.04 * S;
            blade.position.set(Math.sin(ang) * midR, 0, Math.cos(ang) * midR);
            blade.rotation.set(0, ang, 0.34);
            rotorPivot.add(blade);
        }
    }
    stackGeo.dispose();
    bandGeo.dispose();
    ribGeo.dispose();
    hubGeo.dispose();
    bladeGeo.dispose();

    if (coolingStackCount === 'dual') {
        const bridgeY = L.roofTopY + L.stackH * 0.46;
        const bridgePipe = makeMesh('cooling_bridge_pipe', makeTaperedTube([
            [L.hallOffsetX - L.stackSpreadX + L.rStackWaist * 0.6, bridgeY, L.stackZ],
            [L.hallOffsetX, bridgeY + 0.14 * S, L.stackZ],
            [L.hallOffsetX + L.stackSpreadX - L.rStackWaist * 0.6, bridgeY, L.stackZ]
        ], 0.13 * S, 12, 10), matSteel);
        animGroup.add(bridgePipe);

        const collarGeo = makeRoundedBox(0.14 * S, 0.34 * S, 0.34 * S, 0.03 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const c = makeMesh(`bridge_collar_${sgn > 0 ? 'l' : 'r'}`, collarGeo, matBrass);
            c.position.set(L.hallOffsetX + sgn * (L.stackSpreadX - L.rStackWaist * 0.92), bridgeY + 0.04 * S, L.stackZ);
            animGroup.add(c);
        }
        collarGeo.dispose();
    }

    // --- 6. Back 3/4 Detail (-Z): Rear Heat Exchanger & Conduit Ports ---
    const rearExY = L.wallBaseY + 1.15 * S;
    const zBackAtEx = -(L.wallD * 0.5 * (1 - (1 - L.wallTaper) * ((rearExY - 0.42 * S - L.wallBaseY) / L.wallH)));
    const rearExBay = markNamedPart(makeMesh('rear_heat_exchanger', makeRecessedPanel(1.56 * S, 0.92 * S, 0.24 * S, 0.10 * S, 0.14 * S, 0.02 * S, { upAxis: '-z' }), matArmor));
    rearExBay.position.set(L.hallOffsetX, rearExY, zBackAtEx - 0.08 * S);
    animGroup.add(rearExBay);

    const louverGeo = makeRoundedBox(1.30 * S, 0.07 * S, 0.10 * S, 0.015 * S, 1, 2.5);
    for (let lv = 0; lv < 4; lv++) {
        const slat = makeMesh(`rear_louver_${lv + 1}`, louverGeo, matDarkIron);
        slat.position.set(L.hallOffsetX, rearExY - 0.27 * S + lv * 0.18 * S, zBackAtEx - 0.14 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }
    louverGeo.dispose();

    const portPts = [
        [0, 0],
        [0.20 * S, 0],
        [0.20 * S, 0.10 * S],
        [0.14 * S, 0.12 * S],
        [0.14 * S, 0.24 * S],
        [0, 0.24 * S]
    ];
    const portGeo = makeLatheProfile(portPts, 14);
    for (const [pi, sgn] of [[1, -1], [2, 1]]) {
        const px = L.hallOffsetX + sgn * L.portX;
        const portMesh = makeMesh(`rear_conduit_port_${pi}`, portGeo, matBrass);
        portMesh.position.set(px, L.portY, -L.wallD * 0.5 - 0.02 * S);
        portMesh.rotation.x = -Math.PI * 0.5;
        animGroup.add(portMesh);

        const cable = makeMesh(`rear_power_cable_${pi}`, makeTaperedTube([
            [px, L.portY + 0.55 * S, -L.wallD * 0.44],
            [px, L.portY + 0.52 * S, -L.wallD * 0.5 - 0.24 * S],
            [px, L.plinthTopY + 0.16 * S, -L.wallD * 0.5 - 0.28 * S],
            [px, L.plinthTopY - 0.02 * S, -L.wallD * 0.5 - 0.12 * S]
        ], 0.065 * S, 12, 8), matDarkIron);
        animGroup.add(cable);
    }
    portGeo.dispose();

    // --- 7. Left Side (-X) Maintenance Hatch & Coolant Canisters ---
    const leftWallX = L.hallOffsetX - L.wallW * 0.5 * (1 - (1 - L.wallTaper) * 0.35);
    const sideHatch = makeMesh('side_maintenance_hatch', makeRecessedPanel(0.20 * S, 0.94 * S, 0.88 * S, 0.08 * S, 0.10 * S, 0.015 * S, { upAxis: '-x' }), matArmor);
    sideHatch.position.set(leftWallX - 0.07 * S, L.wallBaseY + 1.08 * S, 0.42 * S);
    animGroup.add(sideHatch);

    const tankPts = [
        [0, 0],
        [0.24 * S, 0],
        [0.26 * S, 0.12 * S],
        [0.26 * S, 0.96 * S],
        [0.20 * S, 1.10 * S],
        [0, 1.14 * S]
    ];
    const tankGeo = makeLatheProfile(tankPts, 14);
    const tankBandGeo = makeLatheProfile([[0, 0], [0.275 * S, 0], [0.275 * S, 0.08 * S], [0, 0.08 * S]], 14);
    const tankClampedX = Math.max(-L.plinthUpperW * 0.5 + 0.34 * S, L.hallOffsetX - L.wallW * 0.5 - 0.28 * S);
    for (const [ti, tz] of [[1, -0.45 * S], [2, -1.08 * S]]) {
        const tank = makeMesh(`coolant_canister_${ti}`, tankGeo, matSteel);
        tank.position.set(tankClampedX, L.plinthTopY - 0.02 * S, tz);
        const b1 = makeMesh(`coolant_band_${ti}_a`, tankBandGeo, matBrass);
        b1.position.set(tankClampedX, L.plinthTopY + 0.28 * S, tz);
        const b2 = makeMesh(`coolant_band_${ti}_b`, tankBandGeo, matBrass);
        b2.position.set(tankClampedX, L.plinthTopY + 0.74 * S, tz);
        animGroup.add(tank, b1, b2);
    }
    tankGeo.dispose();
    tankBandGeo.dispose();

    // --- 8. Hero Asymmetric Focal Accent (+X): High-Voltage Transformer Yard & Beacon Mast ---
    let transformerTank = null;
    if (hasTransformerYard) {
        const tx = Math.min(L.plinthUpperW * 0.5 - 0.52 * S, L.hallOffsetX + L.wallW * 0.5 + 0.54 * S);
        const tz = 0.16 * S;
        transformerTank = markNamedPart(makeMesh('transformer_tank', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 1.08 * S, 1.44 * S, 0.05 * S, 2, 2.45)), matArmor));
        transformerTank.position.set(tx, L.plinthTopY + 0.52 * S, tz);
        animGroup.add(transformerTank);

        const insPts = [
            [0, 0],
            [0.11 * S, 0],
            [0.11 * S, 0.08 * S],
            [0.06 * S, 0.12 * S],
            [0.12 * S, 0.18 * S],
            [0.06 * S, 0.24 * S],
            [0.11 * S, 0.30 * S],
            [0.05 * S, 0.38 * S],
            [0, 0.42 * S]
        ];
        const insGeo = makeLatheProfile(insPts, 12);
        for (let k = 0; k < 3; k++) {
            const iz = tz - 0.42 * S + k * 0.42 * S;
            const ins = makeMesh(`hv_insulator_${k + 1}`, insGeo, matCeramic);
            ins.position.set(tx, L.plinthTopY + 1.04 * S, iz);
            animGroup.add(ins);
        }
        insGeo.dispose();

        for (const [bi, bz] of [[1, tz - 0.42 * S], [2, tz + 0.42 * S]]) {
            makeStrutBetween(
                `hv_busbar_${bi}`,
                [tx, L.plinthTopY + 1.38 * S, bz],
                [L.hallOffsetX + L.wallW * 0.46, L.plinthTopY + 1.48 * S, bz],
                0.036 * S,
                matBrass,
                { parent: animGroup, embed: 0.03 * S }
            );
        }

        const gaugeDecalMat = makeCanvasDecal('mat_rts_voltage_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#1E242C';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = w * 0.05;
            ctx2d.stroke();
            ctx2d.strokeStyle = energyHex;
            ctx2d.lineWidth = w * 0.04;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 2.1);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF5A36';
            ctx2d.lineWidth = w * 0.035;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.72, h * 0.34);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E8EEF5';
            ctx2d.font = `bold ${Math.round(h * 0.14)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('KV', w * 0.5, h * 0.74, w * 0.42);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.12 });

        mountSurfaceDecal('transformer_gauge_dial', transformerTank, gaugeDecalMat, [0.44 * S, 0.44 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        const mastX = Math.min(L.plinthUpperW * 0.5 - 0.24 * S, tx + 0.18 * S);
        const mastZ = -1.16 * S;
        const mastH = L.wallH + 1.38 * S;
        const mastBase = makeMesh('beacon_mast_base', makeRoundedBox(0.34 * S, 0.26 * S, 0.34 * S, 0.03 * S, 1, 2.5), matArmor);
        mastBase.position.set(mastX, L.plinthTopY + 0.12 * S, mastZ);
        const mastPole = markNamedPart(makeMesh('beacon_mast_pole', makeTaperedTube([
            [mastX, L.plinthTopY + 0.20 * S, mastZ],
            [mastX, L.plinthTopY + mastH, mastZ]
        ], [0.068 * S, 0.032 * S], 8, 10), matSteel));
        const beaconTip = makeMesh('beacon_status_tip', makeLatheProfile([
            [0, 0],
            [0.095 * S, 0.03 * S],
            [0.095 * S, 0.14 * S],
            [0, 0.20 * S]
        ], 12), matBeacon, false);
        beaconTip.position.set(mastX, L.plinthTopY + mastH - 0.02 * S, mastZ);
        animGroup.add(mastBase, mastPole, beaconTip);
    }

    // --- 9. Standard Sockets & Colliders ---
    addSocket('front_entry', animGroup, [L.hallOffsetX, L.plinthTopY, rampZ + 0.22 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.hallOffsetX, L.roofTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.hallOffsetX - L.portX, L.portY, -L.wallD * 0.5 - 0.24 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.hallOffsetX + L.portX, L.portY, -L.wallD * 0.5 - 0.24 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinthBase, { name: 'col_power_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(hallMesh, { name: 'col_reactor_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(stackColliderNodes, { name: 'col_cooling_stacks', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (transformerTank) {
        addAutoCollider(transformerTank, { name: 'col_transformer_yard', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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