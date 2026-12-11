// Asset: rts_cooling_tower | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Hyperboloid RTS power-plant cooling tower with spinning exhaust turbine, armored control bunker, and modular condenser wing.
// Pivot: bottom-center | Front: +Z | Scale: ~5.4m hero RTS diorama structure.

export const meta = {
    id: 'rts_cooling_tower',
    name: 'RTS Cooling Tower',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets', 'rotary_exhaust_fan'],
    sceneTags: ['rts', 'cooling_tower', 'power_plant', 'industrial', 'base_building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'allied_cobalt', options: ['allied_cobalt', 'crimson_reactor', 'hazard_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.4, max: 6.4, step: 0.5 },
        hasCondenserWing: { type: 'boolean', group: 'structure', default: true },
        hasSafetyRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Allied Power Tower',
            values: { colorway: 'allied_cobalt', accentColor: '', towerHeight: 5.4, hasCondenserWing: true, hasSafetyRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Cooler',
            values: { colorway: 'allied_cobalt', accentColor: '', towerHeight: 4.4, hasCondenserWing: false, hasSafetyRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Reactor Complex',
            values: { colorway: 'crimson_reactor', accentColor: '', towerHeight: 6.4, hasCondenserWing: true, hasSafetyRing: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Overdrive Mode',
            values: { colorway: 'allied_cobalt', accentColor: '#00E5FF', towerHeight: 5.9, hasCondenserWing: true, hasSafetyRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Hazard Condenser Rig',
            values: { colorway: 'hazard_ochre', accentColor: '#FF9E2C', towerHeight: 4.9, hasCondenserWing: true, hasSafetyRing: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['rts_command_center', 'rts_turret_bunker', 'rts_resource_refinery', 'rts_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['allied_cobalt', 'crimson_reactor', 'hazard_ochre'], 'allied_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.4, 6.4, 5.4);
    const hasCondenserWing = options.hasCondenserWing !== undefined ? Boolean(options.hasCondenserWing) : true;
    const hasSafetyRing = options.hasSafetyRing !== undefined ? Boolean(options.hasSafetyRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasCondenserWing, hasSafetyRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        allied_cobalt: { concrete: '#8E96A0', faction: '#2F6FD6', steel: '#B4C0CC', darkIron: '#3A414A', hazard: '#E5A832', water: '#3AA6C8', glow: '#00E5FF', unitCode: '04' },
        crimson_reactor: { concrete: '#83878E', faction: '#C93B4B', steel: '#A8B2BC', darkIron: '#343840', hazard: '#E0922C', water: '#469BB8', glow: '#FF5E3A', unitCode: '07' },
        hazard_ochre: { concrete: '#96938A', faction: '#D48A28', steel: '#B0B8C0', darkIron: '#3C3F44', hazard: '#F2C13A', water: '#3E9EA8', glow: '#FF9E2C', unitCode: '12' }
    };
    const pal = PALETTES[colorway] || PALETTES.allied_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const basinH = 0.34 * S;
    const intakeGapH = 0.52 * S;
    const shellBotY = plinthH + basinH + intakeGapH - 0.04 * S;
    const totalH = towerHeight * S;
    const shellH = Math.max(2.6 * S, totalH - shellBotY);
    const towerTopY = shellBotY + shellH;
    const rTowerBase = 1.68 * S;
    const rTowerWaist = 1.06 * S;
    const rTowerTop = 1.24 * S;
    const plinthW = (hasCondenserWing ? 5.9 : 4.7) * S;
    const plinthD = 4.9 * S;
    const towerOffsetX = hasCondenserWing ? -0.35 * S : 0;

    const L = strictLayout({
        S,
        plinthW,
        plinthH,
        plinthD,
        basinH,
        intakeGapH,
        towerOffsetX,
        shellBotY,
        shellH,
        towerTopY,
        rTowerBase,
        rTowerWaist,
        rTowerTop,
        rBasinOut: rTowerBase + 0.24 * S,
        rBasinIn: rTowerBase + 0.04 * S,
        shellWallThick: 0.16 * S,
        fanDeckY: shellBotY + shellH * 0.56,
        bunkerW: 1.72 * S,
        bunkerH: 1.46 * S,
        bunkerD: 1.18 * S,
        bunkerZ: rTowerBase + 0.36 * S,
        condenserX: towerOffsetX + rTowerBase + 0.92 * S,
        condenserW: 1.46 * S,
        condenserH: 1.62 * S,
        condenserD: 2.24 * S,
        portAX: hasCondenserWing ? (towerOffsetX + rTowerBase + 1.68 * S) : (towerOffsetX + rTowerBase + 0.36 * S),
        portBX: towerOffsetX - rTowerBase - 0.56 * S
    });

    const evalHyperboloidR = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const waistT = 0.72;
        if (u <= waistT) {
            const k = (waistT - u) / waistT;
            return L.rTowerWaist + (L.rTowerBase - L.rTowerWaist) * k * k;
        }
        const k = (u - waistT) / (1 - waistT);
        return L.rTowerWaist + (L.rTowerTop - L.rTowerWaist) * k * k;
    };

    const matConcrete = makeMat('mat_tower_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matFaction = makeMat('mat_tower_faction', 'primary_surface', {
        color: pal.faction, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_tower_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matDarkIron = makeMat('mat_tower_iron', 'secondary_trim', {
        color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matHazard = makeMat('mat_tower_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.50, metalness: 0.05
    });
    const matWater = makeMat('mat_tower_coolant', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.15, transparent: false
    });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.allied_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_concrete) matByName.mat_tower_concrete.color.set(p.concrete);
        if (matByName.mat_tower_faction) matByName.mat_tower_faction.color.set(p.faction);
        if (matByName.mat_tower_steel) matByName.mat_tower_steel.color.set(p.steel);
        if (matByName.mat_tower_iron) matByName.mat_tower_iron.color.set(p.darkIron);
        if (matByName.mat_tower_hazard) matByName.mat_tower_hazard.color.set(p.hazard);
        if (matByName.mat_tower_coolant) matByName.mat_tower_coolant.color.set(p.water);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.24);
            setNightEmissive(matByName.mat_tower_glow, g, 1.55);
        }
    });

    const plinthBase = markNamedPart(makeMesh(
        'cooling_tower_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.4),
        matConcrete
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthTrim = makeMesh(
        'plinth_steel_curb',
        makeRoundedBox(L.plinthW - 0.16 * S, 0.08 * S, L.plinthD - 0.16 * S, 0.03 * S, 2, 2.5),
        matDarkIron
    );
    plinthTrim.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(plinthTrim);

    const basinPts = [
        [0, 0],
        [L.rBasinOut, 0],
        [L.rBasinOut, L.basinH - 0.04 * S],
        [L.rBasinOut - 0.04 * S, L.basinH],
        [L.rBasinIn + 0.03 * S, L.basinH],
        [L.rBasinIn, L.basinH - 0.03 * S],
        [L.rBasinIn, L.basinH * 0.36],
        [0, L.basinH * 0.36]
    ];
    const basinMesh = markNamedPart(makeMesh('coolant_catch_basin', makeLatheProfile(basinPts, 28, null, 35), matConcrete));
    basinMesh.position.set(L.towerOffsetX, L.plinthH - 0.02 * S, 0);
    animGroup.add(basinMesh);

    const poolPts = [
        [0, 0],
        [L.rBasinIn + 0.01 * S, 0],
        [L.rBasinIn + 0.01 * S, 0.08 * S],
        [0, 0.08 * S]
    ];
    const coolantPool = makeMesh('coolant_basin_pool', makeLatheProfile(poolPts, 24), matWater, false);
    coolantPool.position.set(L.towerOffsetX, L.plinthH + L.basinH * 0.44, 0);
    animGroup.add(coolantPool);

    const centralPedestalPts = [
        [0, 0],
        [0.44 * S, 0],
        [0.36 * S, L.intakeGapH + 0.48 * S],
        [0, L.intakeGapH + 0.48 * S]
    ];
    const centralPedestal = makeMesh('intake_center_column', makeLatheProfile(centralPedestalPts, 16), matDarkIron);
    centralPedestal.position.set(L.towerOffsetX, L.plinthH + L.basinH * 0.36, 0);
    animGroup.add(centralPedestal);

    const shellPts = [[0, 0]];
    const shellSteps = 16;
    for (let i = 0; i <= shellSteps; i++) {
        const t = i / shellSteps;
        shellPts.push([evalHyperboloidR(t), t * L.shellH]);
    }
    shellPts.push([L.rTowerTop - 0.04 * S, L.shellH + 0.05 * S]);
    shellPts.push([L.rTowerTop - L.shellWallThick + 0.03 * S, L.shellH + 0.05 * S]);
    shellPts.push([L.rTowerTop - L.shellWallThick, L.shellH - 0.02 * S]);
    const innerFloorT = 0.52;
    for (let i = shellSteps - 1; i >= Math.round(shellSteps * innerFloorT); i--) {
        const t = i / shellSteps;
        shellPts.push([Math.max(0.2 * S, evalHyperboloidR(t) - L.shellWallThick), t * L.shellH]);
    }
    shellPts.push([0, L.shellH * innerFloorT]);

    const towerShell = markNamedPart(makeMesh(
        'tower_hyperboloid_shell',
        makeLatheProfile(shellPts, 32, null, 38),
        matConcrete
    ));
    towerShell.position.set(L.towerOffsetX, L.shellBotY, 0);
    animGroup.add(towerShell);

    const makeBandProfile = (t0, t1, proud) => {
        const y0 = t0 * L.shellH;
        const y1 = t1 * L.shellH;
        const r0 = evalHyperboloidR(t0) + proud;
        const r1 = evalHyperboloidR(t1) + proud;
        const rIn0 = Math.max(0.2 * S, evalHyperboloidR(t0) - 0.05 * S);
        const rIn1 = Math.max(0.2 * S, evalHyperboloidR(t1) - 0.05 * S);
        return [
            [0, y0], [rIn0, y0], [r0, y0 + 0.02 * S], [r1, y1 - 0.02 * S], [rIn1, y1], [0, y1]
        ];
    };

    const factionBand = markNamedPart(makeMesh(
        'tower_faction_stripe',
        makeLatheProfile(makeBandProfile(0.62, 0.78, 0.035 * S), 32, null, 32),
        matFaction
    ));
    factionBand.position.set(L.towerOffsetX, L.shellBotY, 0);
    animGroup.add(factionBand);

    const lowerRing = makeMesh(
        'tower_compression_ring_bot',
        makeLatheProfile(makeBandProfile(0.0, 0.055, 0.065 * S), 32, null, 32),
        matDarkIron
    );
    lowerRing.position.set(L.towerOffsetX, L.shellBotY, 0);
    animGroup.add(lowerRing);

    const topCrownRing = makeMesh(
        'tower_rim_collar',
        makeLatheProfile(makeBandProfile(0.945, 1.0, 0.055 * S), 32, null, 32),
        matSteel
    );
    topCrownRing.position.set(L.towerOffsetX, L.shellBotY, 0);
    animGroup.add(topCrownRing);

    const stiltPairs = 10;
    const rStiltBot = L.rBasinOut - 0.10 * S;
    const rStiltTop = L.rTowerBase - 0.06 * S;
    const yStiltBot = L.plinthH + L.basinH - 0.04 * S;
    const yStiltTop = L.shellBotY + 0.14 * S;
    for (let i = 0; i < stiltPairs; i++) {
        const a0 = (i / stiltPairs) * Math.PI * 2;
        const aMid = ((i + 0.5) / stiltPairs) * Math.PI * 2;
        const aNext = ((i + 1) / stiltPairs) * Math.PI * 2;
        const pBot = [L.towerOffsetX + Math.cos(aMid) * rStiltBot, yStiltBot, Math.sin(aMid) * rStiltBot];
        const pTopA = [L.towerOffsetX + Math.cos(a0) * rStiltTop, yStiltTop, Math.sin(a0) * rStiltTop];
        const pTopB = [L.towerOffsetX + Math.cos(aNext) * rStiltTop, yStiltTop, Math.sin(aNext) * rStiltTop];
        makeStrutBetween(`intake_stilt_${i}_a`, pBot, pTopA, 0.062 * S, matSteel, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
        makeStrutBetween(`intake_stilt_${i}_b`, pBot, pTopB, 0.062 * S, matSteel, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 });
    }

    const rThroatIn = L.rTowerWaist - L.shellWallThick - 0.03 * S;
    const throatGlowPts = [
        [0, 0],
        [rThroatIn * 0.94, 0],
        [rThroatIn * 0.94, 0.08 * S],
        [0, 0.08 * S]
    ];
    const throatGlow = makeMesh('tower_throat_glow', makeLatheProfile(throatGlowPts, 24), matGlow, false);
    throatGlow.position.set(L.towerOffsetX, L.fanDeckY - 0.02 * S, 0);
    animGroup.add(throatGlow);

    for (let s = 0; s < 4; s++) {
        const ang = (s / 4) * Math.PI * 2 + Math.PI * 0.25;
        makeStrutBetween(
            `fan_spider_strut_${s}`,
            [L.towerOffsetX, L.fanDeckY + 0.10 * S, 0],
            [L.towerOffsetX + Math.cos(ang) * (rThroatIn + 0.10 * S), L.fanDeckY + 0.10 * S, Math.sin(ang) * (rThroatIn + 0.10 * S)],
            0.045 * S, matDarkIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 }
        );
    }

    const rotorPivot = mountPivotAtLocal(
        'rotor_pivot',
        animGroup,
        [L.towerOffsetX, L.fanDeckY + 0.22 * S, 0],
        {
            role: 'exhaust_fan',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 36, spinAxis: 'y' }
        }
    );
    const hubPts = [
        [0, -0.06 * S], [0.24 * S, -0.06 * S], [0.26 * S, 0.08 * S], [0.16 * S, 0.22 * S], [0, 0.26 * S]
    ];
    const fanHub = markNamedPart(makeMesh('exhaust_fan_hub', makeLatheProfile(hubPts, 16), matSteel));
    rotorPivot.add(fanHub);

    const rFanBlade = rThroatIn * 0.88;
    const bladeLen = rFanBlade - 0.18 * S;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeLen, 0.045 * S, 0.24 * S, 0.015 * S, 1, 2.5));
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const blade = makeMesh(`exhaust_fan_blade_${b + 1}`, bladeGeo, matFaction);
        const rMid = 0.18 * S + bladeLen * 0.5;
        blade.position.set(Math.cos(ang) * rMid, 0.04 * S, Math.sin(ang) * rMid);
        blade.rotation.set(0, -ang, 0);
        blade.rotateX(0.32);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const bunkerBaseY = L.plinthH - 0.02 * S;
    const bunkerBody = markNamedPart(makeMesh(
        'control_bunker_body',
        makeRoundedBox(L.bunkerW, L.bunkerH, L.bunkerD, 0.07 * S, 2, 2.45, 0.92),
        matConcrete
    ));
    bunkerBody.position.set(L.towerOffsetX, bunkerBaseY + L.bunkerH * 0.5, L.bunkerZ);
    animGroup.add(bunkerBody);

    const bunkerCap = makeMesh(
        'control_bunker_armor_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW * 0.94, 0.20 * S, L.bunkerD * 0.94, 0.05 * S, 2, 2.4)),
        matFaction
    );
    bunkerCap.position.set(L.towerOffsetX, bunkerBaseY + L.bunkerH + 0.04 * S, L.bunkerZ);
    animGroup.add(bunkerCap);

    const bunkerRoofVent = makeMesh(
        'bunker_roof_vent',
        makeRoundedBox(0.62 * S, 0.22 * S, 0.46 * S, 0.04 * S, 2, 2.4),
        matDarkIron
    );
    bunkerRoofVent.position.set(L.towerOffsetX + 0.28 * S, bunkerBaseY + L.bunkerH + 0.22 * S, L.bunkerZ - 0.06 * S);
    animGroup.add(bunkerRoofVent);

    const bunkerFrontZ = L.bunkerZ + L.bunkerD * 0.5;
    const blastDoor = markNamedPart(makeMesh(
        'bunker_blast_door',
        makeRecessedPanel(0.68 * S, 0.96 * S, 0.22 * S, 0.08 * S, 0.14 * S, 0.02 * S),
        matSteel
    ));
    blastDoor.position.set(L.towerOffsetX - 0.34 * S, bunkerBaseY + 0.50 * S, bunkerFrontZ + 0.02 * S);
    animGroup.add(blastDoor);

    const viewPort = makeMesh(
        'bunker_telemetry_window',
        makeRecessedPanel(0.58 * S, 0.38 * S, 0.18 * S, 0.06 * S, 0.10 * S, 0.015 * S),
        matDarkIron
    );
    viewPort.position.set(L.towerOffsetX + 0.36 * S, bunkerBaseY + 0.88 * S, bunkerFrontZ + 0.01 * S);
    animGroup.add(viewPort);

    const viewGlass = makeMesh(
        'bunker_telemetry_glow',
        makeRoundedBox(0.44 * S, 0.24 * S, 0.04 * S, 0.01 * S, 1, 2.6),
        matGlow,
        false
    );
    viewGlass.position.set(L.towerOffsetX + 0.36 * S, bunkerBaseY + 0.88 * S, bunkerFrontZ + 0.02 * S);
    animGroup.add(viewGlass);

    for (const sgn of [-1, 1]) {
        const bollard = makeMesh(
            `entry_bollard_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.14 * S, 0.38 * S, 0.14 * S, 0.03 * S, 1, 2.5),
            matHazard
        );
        bollard.position.set(L.towerOffsetX + sgn * 0.78 * S, L.plinthH + 0.18 * S, Math.min(L.plinthD * 0.5 - 0.16 * S, bunkerFrontZ + 0.20 * S));
        animGroup.add(bollard);
    }

    const plaqueMat = makeCanvasDecal('mat_cooling_unit_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 + 8, 42);
            ctx2d.lineTo(i * 64 - 24, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = pal.faction;
        ctx2d.fillRect(16, 56, w - 32, h - 72);
        ctx2d.strokeStyle = '#E6EDF5';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(22, 62, w - 44, h - 84);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(`COOL-${pal.unitCode}`, w * 0.5, h * 0.54, w - 64);
        ctx2d.fillStyle = '#D9E4F0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('THERMAL EXCHANGE', w * 0.5, h * 0.78, w - 64);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.18 });
    mountSurfaceDecal('bunker_unit_plaque', bunkerCap, plaqueMat, [0.96 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.012 * S, parent: animGroup
    });

    const ladderX = L.towerOffsetX - 0.42 * S;
    const ladderTopT = 0.88;
    const ladderBotY = L.plinthH + 0.12 * S;
    const ladderTopY = L.shellBotY + L.shellH * ladderTopT;
    const rAtLadderBot = L.rBasinOut + 0.06 * S;
    const rAtLadderTop = evalHyperboloidR(ladderTopT) + 0.14 * S;
    const ladderZBot = -Math.min(L.plinthD * 0.5 - 0.18 * S, rAtLadderBot);
    const ladderZTop = -rAtLadderTop;
    for (const dx of [-0.16 * S, 0.16 * S]) {
        makeStrutBetween(
            `rear_ladder_rail_${dx > 0 ? 'l' : 'r'}`,
            [ladderX + dx, ladderBotY, ladderZBot],
            [ladderX + dx, ladderTopY, ladderZTop],
            0.028 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
        );
    }
    const rungCount = 8;
    for (let r = 0; r < rungCount; r++) {
        const u = (r + 0.5) / rungCount;
        const ry = ladderBotY + (ladderTopY - ladderBotY) * u;
        const rz = ladderZBot + (ladderZTop - ladderZBot) * u;
        makeStrutBetween(
            `rear_ladder_rung_${r + 1}`,
            [ladderX - 0.16 * S, ry, rz],
            [ladderX + 0.16 * S, ry, rz],
            0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
        );
        if (r === 2 || r === 5 || r === 7) {
            const shellT = Math.max(0.05, Math.min(0.95, (ry - L.shellBotY) / L.shellH));
            const rWall = evalHyperboloidR(shellT);
            makeStrutBetween(
                `rear_ladder_tie_${r}`,
                [ladderX, ry, rz],
                [ladderX, ry, -rWall + 0.05 * S],
                0.024 * S, matDarkIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
            );
        }
    }

    const tankX = L.towerOffsetX + 0.68 * S;
    const tankZ = -Math.min(L.plinthD * 0.5 - 0.56 * S, L.rBasinOut + 0.26 * S);
    const tankPts = [
        [0, 0], [0.34 * S, 0], [0.38 * S, 0.14 * S], [0.38 * S, 0.96 * S], [0.32 * S, 1.12 * S], [0, 1.16 * S]
    ];
    const surgeTank = markNamedPart(makeMesh('rear_coolant_surge_tank', makeLatheProfile(tankPts, 18), matFaction));
    surgeTank.position.set(tankX, L.plinthH + 0.08 * S, tankZ);
    animGroup.add(surgeTank);
    const tankBase = makeMesh('rear_surge_tank_cradle', makeRoundedBox(0.64 * S, 0.16 * S, 0.64 * S, 0.03 * S, 1, 2.5), matDarkIron);
    tankBase.position.set(tankX, L.plinthH + 0.06 * S, tankZ);
    animGroup.add(tankBase);
    makeStrutBetween(
        'rear_surge_pipe',
        [tankX, L.plinthH + 0.72 * S, tankZ + 0.28 * S],
        [L.towerOffsetX + 0.42 * S, L.shellBotY + 0.36 * S, -L.rTowerBase + 0.12 * S],
        0.085 * S, matSteel, { parent: animGroup, embed: 0.05 * S, radialSeg: 8 }
    );

    const transX = L.towerOffsetX - L.rTowerBase - 0.30 * S;
    const transClampedX = Math.max(-L.plinthW * 0.5 + 0.42 * S, transX);
    const transformerBox = markNamedPart(makeMesh(
        'side_transformer_unit',
        makeRoundedBox(0.68 * S, 0.96 * S, 1.16 * S, 0.05 * S, 2, 2.45),
        matDarkIron
    ));
    transformerBox.position.set(transClampedX, L.plinthH + 0.46 * S, 0);
    animGroup.add(transformerBox);

    const insPts = [[0, 0], [0.09 * S, 0], [0.06 * S, 0.10 * S], [0.09 * S, 0.16 * S], [0.06 * S, 0.24 * S], [0.08 * S, 0.30 * S], [0, 0.34 * S]];
    const insGeo = makeLatheProfile(insPts, 12);
    for (const dz of [-0.30 * S, 0, 0.30 * S]) {
        const ins = makeMesh(`transformer_insulator_${dz > 0 ? 'f' : (dz < 0 ? 'b' : 'm')}`, insGeo, matHazard);
        ins.position.set(transClampedX, L.plinthH + 0.92 * S, dz);
        animGroup.add(ins);
    }
    insGeo.dispose();

    const portBFlange = makeMesh('coolant_port_b_flange', makeLatheProfile([[0, 0], [0.20 * S, 0], [0.20 * S, 0.14 * S], [0.14 * S, 0.24 * S], [0, 0.24 * S]], 14), matSteel);
    portBFlange.position.set(transClampedX - 0.28 * S, L.plinthH + 0.54 * S, 0);
    portBFlange.rotation.z = Math.PI * 0.5;
    animGroup.add(portBFlange);

    let condenserBody = null;
    if (hasCondenserWing) {
        const cX = Math.min(L.plinthW * 0.5 - L.condenserW * 0.5 - 0.12 * S, L.condenserX);
        condenserBody = markNamedPart(makeMesh(
            'condenser_annex_housing',
            makeRoundedBox(L.condenserW, L.condenserH, L.condenserD, 0.07 * S, 2, 2.45, 0.94),
            matFaction
        ));
        condenserBody.position.set(cX, L.plinthH + L.condenserH * 0.5 - 0.02 * S, 0);
        animGroup.add(condenserBody);

        const louverIntake = makeMesh(
            'condenser_side_louver',
            makeRecessedPanel(0.22 * S, 0.94 * S, 1.56 * S, 0.09 * S, 0.14 * S, 0.02 * S, { upAxis: '+x' }),
            matDarkIron
        );
        louverIntake.position.set(cX + L.condenserW * 0.5 - 0.04 * S, L.plinthH + 0.78 * S, 0);
        animGroup.add(louverIntake);

        const finGeo = makeRoundedBox(L.condenserW * 0.76, 0.34 * S, 0.12 * S, 0.02 * S, 1, 2.5);
        for (let f = 0; f < 5; f++) {
            const fz = -0.76 * S + f * 0.38 * S;
            const fin = makeMesh(`condenser_radiator_fin_${f + 1}`, finGeo, matSteel);
            fin.position.set(cX, L.plinthH + L.condenserH + 0.14 * S, fz);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const condGlow = makeMesh(
            'condenser_status_strip',
            makeRoundedBox(0.08 * S, 0.14 * S, 1.32 * S, 0.02 * S, 1, 2.5),
            matGlow,
            false
        );
        condGlow.position.set(cX + L.condenserW * 0.5 + 0.02 * S, L.plinthH + L.condenserH - 0.22 * S, 0);
        animGroup.add(condGlow);

        for (const [pi, pz] of [[1, -0.46 * S], [2, 0.46 * S]]) {
            const pipePath = [
                [cX - L.condenserW * 0.32, L.plinthH + L.condenserH * 0.68, pz],
                [cX - L.condenserW * 0.56, L.plinthH + L.condenserH * 0.88, pz],
                [L.towerOffsetX + evalHyperboloidR(0.30) + 0.18 * S, L.shellBotY + L.shellH * 0.30, pz],
                [L.towerOffsetX + evalHyperboloidR(0.30) - 0.12 * S, L.shellBotY + L.shellH * 0.30, pz]
            ];
            const pipeMesh = markNamedPart(makeMesh(
                `condenser_coolant_pipe_${pi}`,
                makeTaperedTube(pipePath, 0.13 * S, 16, 10, { capEnds: true }),
                matSteel
            ));
            animGroup.add(pipeMesh);
        }

        const portAFlange = makeMesh('coolant_port_a_flange', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.22 * S, 0.14 * S], [0.15 * S, 0.24 * S], [0, 0.24 * S]], 14), matSteel);
        portAFlange.position.set(cX + L.condenserW * 0.5 - 0.02 * S, L.plinthH + 0.62 * S, 0);
        portAFlange.rotation.z = -Math.PI * 0.5;
        animGroup.add(portAFlange);
    } else {
        const portAStub = makeMesh('coolant_port_a_stub', makeLatheProfile([[0, 0], [0.20 * S, 0], [0.20 * S, 0.14 * S], [0.14 * S, 0.28 * S], [0, 0.28 * S]], 14), matSteel);
        portAStub.position.set(L.towerOffsetX + L.rBasinOut - 0.06 * S, L.plinthH + 0.22 * S, 0);
        portAStub.rotation.z = -Math.PI * 0.5;
        animGroup.add(portAStub);
    }

    if (hasSafetyRing) {
        const ringT = 0.84;
        const ringY = L.shellBotY + L.shellH * ringT;
        const rRingIn = evalHyperboloidR(ringT) - 0.04 * S;
        const rRingOut = evalHyperboloidR(ringT) + 0.26 * S;
        const catwalkPts = [
            [0, 0], [rRingIn, 0], [rRingOut, 0], [rRingOut, 0.12 * S], [rRingIn, 0.12 * S], [0, 0.12 * S]
        ];
        const catwalkRing = markNamedPart(makeMesh('upper_catwalk_ring', makeLatheProfile(catwalkPts, 32, null, 35), matDarkIron));
        catwalkRing.position.set(L.towerOffsetX, ringY, 0);
        animGroup.add(catwalkRing);

        const railPts = [
            [0, 0], [rRingOut - 0.05 * S, 0], [rRingOut, 0], [rRingOut, 0.06 * S], [rRingOut - 0.05 * S, 0.06 * S], [0, 0.06 * S]
        ];
        const topRail = makeMesh('upper_catwalk_handrail', makeLatheProfile(railPts, 32, null, 35), matHazard);
        topRail.position.set(L.towerOffsetX, ringY + 0.36 * S, 0);
        animGroup.add(topRail);

        const rBraceBot = evalHyperboloidR(ringT - 0.10) - 0.03 * S;
        const yBraceBot = L.shellBotY + L.shellH * (ringT - 0.10);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const ca = Math.cos(a), sa = Math.sin(a);
            makeStrutBetween(
                `catwalk_brace_${i + 1}`,
                [L.towerOffsetX + ca * rBraceBot, yBraceBot, sa * rBraceBot],
                [L.towerOffsetX + ca * (rRingOut - 0.05 * S), ringY + 0.04 * S, sa * (rRingOut - 0.05 * S)],
                0.034 * S, matSteel, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
            );
            makeStrutBetween(
                `catwalk_stanchion_${i + 1}`,
                [L.towerOffsetX + ca * (rRingOut - 0.03 * S), ringY + 0.08 * S, sa * (rRingOut - 0.03 * S)],
                [L.towerOffsetX + ca * (rRingOut - 0.03 * S), ringY + 0.39 * S, sa * (rRingOut - 0.03 * S)],
                0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 }
            );
        }

        const beaconDomeGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.10 * S, 0.08 * S], [0.07 * S, 0.16 * S], [0, 0.18 * S]], 12);
        const rRimMid = L.rTowerTop - L.shellWallThick * 0.45;
        for (let b = 0; b < 4; b++) {
            const a = (b / 4) * Math.PI * 2 + Math.PI * 0.25;
            const bx = L.towerOffsetX + Math.cos(a) * rRimMid;
            const bz = Math.sin(a) * rRimMid;
            makeStrutBetween(
                `aviation_beacon_mast_${b + 1}`,
                [bx, L.towerTopY - 0.04 * S, bz],
                [bx, L.towerTopY + 0.34 * S, bz],
                0.032 * S, matSteel, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 }
            );
            const dome = makeMesh(`aviation_beacon_dome_${b + 1}`, beaconDomeGeo, matGlow, false);
            dome.position.set(bx, L.towerTopY + 0.32 * S, bz);
            animGroup.add(dome);
        }
        beaconDomeGeo.dispose();
    }

    addSocket('front_entry', animGroup, [L.towerOffsetX - 0.34 * S, L.plinthH, bunkerFrontZ + 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [L.towerOffsetX, L.towerTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('port_a', animGroup, [L.portAX, L.plinthH + 0.62 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portBX, L.plinthH + 0.54 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(plinthBase, { name: 'col_tower_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(towerShell, { name: 'col_tower_shell', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(bunkerBody, { name: 'col_tower_bunker', type: 'box', parentNode: animGroup, layer: 'architecture' });
    if (condenserBody) {
        addAutoCollider(condenserBody, { name: 'col_tower_condenser', type: 'box', parentNode: animGroup, layer: 'architecture' });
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