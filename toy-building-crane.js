// Asset: toy_building_crane | Pack: construction | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi articulated toy tower crane with 360° slewing jib, prismatic trolley, spinning winch gear, and optional hanging toy block.
// Rig: rotary_mechanism (turret_yaw_pivot -> trolley_pivot [prismatic_slide] + gear_pivot [X-spin])

export const meta = {
    id: 'toy_building_crane',
    name: 'Toy Building Crane',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'crane_hoist', 'toy_playset'],
    sceneTags: ['crane', 'toy', 'construction', 'tower_crane', 'machinery', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_yellow', options: ['classic_yellow', 'wooden_montessori', 'retro_red_blue'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerSections: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        trolleyPos: { type: 'number', group: 'proportion', default: 0.62, min: 0.2, max: 0.88, step: 0.04 },
        hasCargoBlock: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Yellow Toy Crane', values: { colorway: 'classic_yellow', accentColor: '', towerSections: 3, trolleyPos: 0.62, hasCargoBlock: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Wooden Playset', values: { colorway: 'wooden_montessori', accentColor: '', towerSections: 2, trolleyPos: 0.32, hasCargoBlock: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Tall 4-Tier Site Crane', values: { colorway: 'classic_yellow', accentColor: '#FF9E2C', towerSections: 4, trolleyPos: 0.84, hasCargoBlock: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Beacon Crane', values: { colorway: 'retro_red_blue', accentColor: '#00E5FF', towerSections: 3, trolleyPos: 0.52, hasCargoBlock: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Retro Unloaded Crane', values: { colorway: 'retro_red_blue', accentColor: '#FF3B6B', towerSections: 3, trolleyPos: 0.76, hasCargoBlock: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['toy_dump_truck', 'toy_excavator_digger', 'toy_cement_mixer', 'toy_bulldozer_loader'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_yellow', 'wooden_montessori', 'retro_red_blue'], 'classic_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerSections = clampInt(options.towerSections, 2, 4, 3);
    const trolleyPos = clamp(options.trolleyPos, 0.2, 0.88, 0.62);
    const hasCargoBlock = options.hasCargoBlock !== undefined ? Boolean(options.hasCargoBlock) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, towerSections, trolleyPos, hasCargoBlock, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_yellow: { primary: '#F2B824', secondary: '#2E3540', wood: '#9C6B3F', metal: '#B8C4D0', rubber: '#262A32', cargo: '#C93B4B', glow: '#FF9E2C' },
        wooden_montessori: { primary: '#D8A25E', secondary: '#3B8C5A', wood: '#9C6B3F', metal: '#C8B078', rubber: '#4E3B2B', cargo: '#2F6FD6', glow: '#FF9E2C' },
        retro_red_blue: { primary: '#D44242', secondary: '#2F6FD6', wood: '#8B5E34', metal: '#C4CDD6', rubber: '#242933', cargo: '#F2B824', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const secH = 0.42 * S;
    const basePadH = 0.08 * S;
    const baseBeamH = 0.14 * S;
    const plinthH = 0.14 * S;
    const mastBotY = basePadH + baseBeamH * 0.5 + plinthH * 0.72;
    const mastH = towerSections * secH;
    const mastTopY = mastBotY + mastH;
    const slewY = mastTopY + 0.10 * S;
    const jibLen = 1.48 * S;
    const counterLen = 0.78 * S;
    const jibHalfW = 0.13 * S;
    const jibH = 0.24 * S;
    const trolleyStartZ = 0.28 * S;
    const trolleyEndZ = jibLen - 0.16 * S;
    const trolleySpan = trolleyEndZ - trolleyStartZ;
    const trolleyTravel = trolleySpan * ((trolleyPos - 0.2) / 0.68);
    const cableDrop = Math.min(0.68 * S, Math.max(0.42 * S, mastH * 0.48));

    const L = strictLayout({
        S, towerSections, hasCargoBlock,
        baseSpan: 1.06 * S, basePadH, baseBeamH, baseBeamW: 0.22 * S, plinthW: 0.50 * S, plinthH,
        mastHalfW: 0.155 * S, mastBotY, secH, mastH, mastTopY,
        rColumn: 0.028 * S, rBrace: 0.017 * S, rCable: 0.011 * S,
        slewY, rSlew: 0.22 * S, slewH: 0.14 * S,
        jibLen, counterLen, jibHalfW, jibH, jibBaseY: 0.09 * S, apexY: 0.60 * S,
        cabX: 0.30 * S, cabY: 0.22 * S, cabZ: 0.04 * S, cabW: 0.30 * S, cabH: 0.34 * S, cabD: 0.38 * S,
        winchY: 0.24 * S, winchZ: -0.44 * S, rGear: 0.135 * S,
        trolleyY: 0.05 * S, trolleyStartZ, trolleyEndZ, trolleySpan, trolleyTravel,
        cableDrop, hookBlockY: -cableDrop, hookSaddleY: -cableDrop - 0.16 * S,
        cargoW: 0.26 * S, cargoH: 0.17 * S, cargoD: 0.18 * S, rStud: 0.028 * S
    });

    const isWoodTheme = colorway === 'wooden_montessori';
    const matPrimary = makeMat('mat_crane_primary', 'primary_surface', {
        color: pal.primary, roughness: isWoodTheme ? 0.66 : 0.42, metalness: 0.04,
        microKind: isWoodTheme ? 'wood' : undefined
    });
    const matSecondary = makeMat('mat_crane_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.48, metalness: 0.06, microKind: 'panel_lines'
    });
    const matWood = makeMat('mat_crane_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matMetal = makeMat('mat_crane_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matTurntable = makeMat('mat_crane_turntable', 'metal_hardware', {
        color: '#525964', roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_crane_gear', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matRubber = makeMat('mat_crane_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCargo = makeMat('mat_crane_cargo', 'cloth_accent', {
        color: pal.cargo, roughness: 0.44, metalness: 0.04
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_primary) matByName.mat_crane_primary.color.set(p.primary);
        if (matByName.mat_crane_secondary) matByName.mat_crane_secondary.color.set(p.secondary);
        if (matByName.mat_crane_wood) matByName.mat_crane_wood.color.set(p.wood);
        if (matByName.mat_crane_metal) matByName.mat_crane_metal.color.set(p.metal);
        if (matByName.mat_crane_rubber) matByName.mat_crane_rubber.color.set(p.rubber);
        if (matByName.mat_crane_cargo) matByName.mat_crane_cargo.color.set(p.cargo);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.28);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.55);
        }
    });

    const smooth = roleProfile.smoothness || 2.4;

    // 1. Cruciform Outrigger Base & Plinth (Static on animGroup)
    const beamX = markNamedPart(makeMesh('crane_base_beam_x', bakeConvexEdgeHighlight(makeRoundedBox(L.baseSpan, L.baseBeamH, L.baseBeamW, 0.028 * S, 2, smooth)), matSecondary));
    beamX.position.set(0, L.basePadH + L.baseBeamH * 0.42, 0);
    const beamZ = makeMesh('crane_base_beam_z', bakeConvexEdgeHighlight(makeRoundedBox(L.baseBeamW * 0.94, L.baseBeamH * 0.96, L.baseSpan, 0.028 * S, 2, smooth)), matSecondary);
    beamZ.position.set(0, L.basePadH + L.baseBeamH * 0.42, 0);
    animGroup.add(beamX, beamZ);

    const padGeo = makeRoundedBox(0.24 * S, L.basePadH, 0.24 * S, 0.024 * S, 2, smooth);
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 8);
    const outriggerCoords = [
        [L.baseSpan * 0.44, 0], [-L.baseSpan * 0.44, 0],
        [0, L.baseSpan * 0.44], [0, -L.baseSpan * 0.44]
    ];
    for (let i = 0; i < outriggerCoords.length; i++) {
        const [ox, oz] = outriggerCoords[i];
        const pad = makeMesh(`crane_outrigger_pad_${i + 1}`, padGeo, matRubber);
        pad.position.set(ox, L.basePadH * 0.5, oz);
        const bolt = makeMesh(`crane_outrigger_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(ox, L.basePadH + L.baseBeamH * 0.84, oz);
        animGroup.add(pad, bolt);
    }
    padGeo.dispose();

    const plinth = markNamedPart(makeMesh('crane_mast_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.03 * S, 2, smooth, 0.90)), matWood));
    plinth.position.set(0, L.basePadH + L.baseBeamH * 0.72 + L.plinthH * 0.35, 0);
    animGroup.add(plinth);

    const matPlinthBadge = makeCanvasDecal('mat_crane_plinth_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B824';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0);
            ctx2d.lineTo(sx + 20 - 32, h * 0.24); ctx2d.lineTo(sx - 32, h * 0.24);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CRANE 01', w * 0.5, h * 0.62, w * 0.86);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('crane_front_badge', plinth, matPlinthBadge, [0.30 * S, 0.10 * S], { face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup });

    // 2. Vertical Lattice Tower Mast + Back Climbing Ladder
    const colSigns = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    for (let c = 0; c < colSigns.length; c++) {
        const [sx, sz] = colSigns[c];
        const col = makeStrutBetween(
            `crane_mast_col_${c + 1}`,
            [sx * L.mastHalfW, L.mastBotY - 0.02 * S, sz * L.mastHalfW],
            [sx * L.mastHalfW, L.mastTopY + 0.03 * S, sz * L.mastHalfW],
            L.rColumn, matPrimary, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
        if (c === 0) markNamedPart(col);
    }

    for (let s = 0; s < L.towerSections; s++) {
        const y0 = L.mastBotY + s * L.secH;
        const y1 = y0 + L.secH;
        for (let e = 0; e < 4; e++) {
            const [ax, az] = colSigns[e];
            const [bx, bz] = colSigns[(e + 1) % 4];
            makeStrutBetween(
                `crane_mast_ring_${s + 1}_${e + 1}`,
                [ax * L.mastHalfW, y1, az * L.mastHalfW],
                [bx * L.mastHalfW, y1, bz * L.mastHalfW],
                L.rBrace, matPrimary, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
            );
            const flip = (s + e) % 2 === 0;
            makeStrutBetween(
                `crane_mast_diag_${s + 1}_${e + 1}`,
                [ax * L.mastHalfW, flip ? y0 : y1, az * L.mastHalfW],
                [bx * L.mastHalfW, flip ? y1 : y0, bz * L.mastHalfW],
                L.rBrace * 0.85, matSecondary, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // Back-face climbing ladder rails & rungs (back_34 detail)
    const ladderZ = -L.mastHalfW - 0.038 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `crane_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.055 * S, L.mastBotY, ladderZ],
            [sx * 0.055 * S, L.mastTopY - 0.02 * S, ladderZ],
            0.011 * S, matMetal, { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
        );
    }
    const rungCount = L.towerSections * 3;
    for (let r = 0; r < rungCount; r++) {
        const ry = L.mastBotY + 0.08 * S + (r / rungCount) * (L.mastH - 0.12 * S);
        makeStrutBetween(
            `crane_ladder_rung_${r + 1}`,
            [-0.055 * S, ry, ladderZ],
            [0.055 * S, ry, ladderZ],
            0.008 * S, matMetal, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
        );
    }

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 0.96, 0], [L.rSlew * 1.02, 0.03 * S], [L.rSlew * 1.02, 0.09 * S], [0, 0.09 * S]
    ], 16);
    const mastCollar = makeMesh('crane_mast_collar', collarGeo, matSecondary);
    mastCollar.position.set(0, L.mastTopY - 0.01 * S, 0);
    animGroup.add(mastCollar);
    collarGeo.dispose();

    // 3. 360-Degree Slewing Turret Assembly (turret_yaw_pivot)
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewDrumGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew * 0.92, -0.02 * S], [L.rSlew, 0.02 * S],
        [L.rSlew, L.slewH], [L.rSlew * 0.88, L.slewH + 0.02 * S], [0, L.slewH + 0.02 * S]
    ], 18);
    turretYawPivot.add(markNamedPart(makeMesh('crane_slew_turntable', slewDrumGeo, matTurntable)));
    slewDrumGeo.dispose();

    const deckPlate = makeMesh('crane_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.08 * S, 0.50 * S, 0.022 * S, 2, smooth)), matSecondary);
    deckPlate.position.set(0, L.jibBaseY + 0.05 * S, -0.04 * S);
    turretYawPivot.add(deckPlate);

    // 4. Operator Cab (Hero Asymmetry on +X Side)
    const cabBracket = makeMesh('crane_cab_bracket', makeRoundedBox(0.24 * S, 0.07 * S, 0.30 * S, 0.016 * S, 2, smooth), matSecondary);
    cabBracket.position.set(L.cabX * 0.58, L.cabY - L.cabH * 0.48, L.cabZ);
    turretYawPivot.add(cabBracket);

    const cabBody = markNamedPart(makeMesh('crane_operator_cab', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.036 * S, 2, smooth)), matPrimary));
    cabBody.position.set(L.cabX, L.cabY, L.cabZ);
    turretYawPivot.add(cabBody);

    const cabFrontRecess = makeMesh('crane_cab_window_frame', makeRecessedPanel(L.cabW * 0.78, L.cabH * 0.56, 0.05 * S, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }), matSecondary);
    cabFrontRecess.position.set(L.cabX, L.cabY + 0.035 * S, L.cabZ + L.cabD * 0.5 - 0.01 * S);
    const cabFrontGlass = makeMesh('crane_cab_windshield', makeRoundedBox(L.cabW * 0.66, L.cabH * 0.44, 0.016 * S, 0.006 * S, 1, 2.4), matGlass, false);
    cabFrontGlass.position.set(L.cabX, L.cabY + 0.035 * S, L.cabZ + L.cabD * 0.5 + 0.012 * S);
    turretYawPivot.add(cabFrontRecess, cabFrontGlass);

    const cabSideRecess = makeMesh('crane_cab_side_frame', makeRecessedPanel(0.05 * S, L.cabH * 0.54, L.cabD * 0.62, 0.024 * S, 0.03 * S, 0.008 * S, { upAxis: '+x' }), matSecondary);
    cabSideRecess.position.set(L.cabX + L.cabW * 0.5 - 0.01 * S, L.cabY + 0.035 * S, L.cabZ);
    const cabSideGlass = makeMesh('crane_cab_side_glass', makeRoundedBox(0.016 * S, L.cabH * 0.42, L.cabD * 0.50, 0.006 * S, 1, 2.4), matGlass, false);
    cabSideGlass.position.set(L.cabX + L.cabW * 0.5 + 0.012 * S, L.cabY + 0.035 * S, L.cabZ);
    turretYawPivot.add(cabSideRecess, cabSideGlass);

    const cabRoofCap = makeMesh('crane_cab_roof', makeRoundedBox(L.cabW * 1.06, 0.042 * S, L.cabD * 1.04, 0.018 * S, 2, smooth), matSecondary);
    cabRoofCap.position.set(L.cabX, L.cabY + L.cabH * 0.5 + 0.012 * S, L.cabZ);
    const cabBeaconBase = makeMesh('crane_cab_beacon_base', makeLatheProfile([[0, 0], [0.046 * S, 0], [0.038 * S, 0.03 * S], [0, 0.03 * S]], 10), matMetal);
    cabBeaconBase.position.set(L.cabX, L.cabY + L.cabH * 0.5 + 0.03 * S, L.cabZ - 0.04 * S);
    const cabBeacon = makeMesh('crane_cab_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    cabBeacon.position.set(L.cabX, L.cabY + L.cabH * 0.5 + 0.072 * S, L.cabZ - 0.04 * S);
    turretYawPivot.add(cabRoofCap, cabBeaconBase, cabBeacon);

    const matCabLogo = makeCanvasDecal('mat_crane_cab_logo', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2E3540';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MAX 5T', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 256, height: 96 });
    mountSurfaceDecal('crane_cab_side_decal', cabBody, matCabLogo, [0.22 * S, 0.07 * S], { face: '+x', offsetUV: [0, -0.095 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot });

    // 5. Apex A-Frame Cathead & Tension Cables
    const apexBaseY = L.jibBaseY + 0.08 * S;
    const apexPts = [
        [-L.jibHalfW, apexBaseY, 0.12 * S], [L.jibHalfW, apexBaseY, 0.12 * S],
        [-L.jibHalfW, apexBaseY, -0.14 * S], [L.jibHalfW, apexBaseY, -0.14 * S]
    ];
    for (let a = 0; a < apexPts.length; a++) {
        makeStrutBetween(`crane_apex_leg_${a + 1}`, apexPts[a], [0, L.apexY, 0], 0.024 * S, matPrimary, { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot });
    }
    const apexCap = markNamedPart(makeMesh('crane_apex_head', makeRoundedBox(0.14 * S, 0.11 * S, 0.16 * S, 0.025 * S, 2, smooth), matSecondary));
    apexCap.position.set(0, L.apexY, 0);
    const apexBeacon = makeMesh('crane_apex_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
    apexBeacon.position.set(0, L.apexY + 0.075 * S, 0);
    turretYawPivot.add(apexCap, apexBeacon);

    // 6. Main Forward Lattice Jib (+Z)
    const jibTopY = L.jibBaseY + L.jibH;
    makeStrutBetween('crane_jib_top_chord', [0, jibTopY, 0.04 * S], [0, jibTopY - 0.05 * S, L.jibLen], 0.026 * S, matPrimary, { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot });
    for (const sx of [-1, 1]) {
        makeStrutBetween(`crane_jib_bot_chord_${sx > 0 ? 'l' : 'r'}`, [sx * L.jibHalfW, L.jibBaseY, 0.04 * S], [sx * L.jibHalfW * 0.72, L.jibBaseY, L.jibLen], 0.024 * S, matPrimary, { embed: 0.015 * S, radialSeg: 8, parent: turretYawPivot });
    }

    const jibBays = 5;
    for (let b = 0; b < jibBays; b++) {
        const u0 = b / jibBays;
        const u1 = (b + 1) / jibBays;
        const z0 = 0.12 * S + u0 * (L.jibLen - 0.16 * S);
        const z1 = 0.12 * S + u1 * (L.jibLen - 0.16 * S);
        const w0 = L.jibHalfW * (1 - 0.28 * u0);
        const w1 = L.jibHalfW * (1 - 0.28 * u1);
        const yt0 = jibTopY - 0.05 * S * u0;
        const yt1 = jibTopY - 0.05 * S * u1;
        makeStrutBetween(`crane_jib_cross_${b + 1}`, [-w1, L.jibBaseY, z1], [w1, L.jibBaseY, z1], 0.016 * S, matSecondary, { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot });
        for (const sx of [-1, 1]) {
            makeStrutBetween(`crane_jib_diag_${b + 1}_${sx > 0 ? 'l' : 'r'}`, [sx * w0, L.jibBaseY, z0], [0, yt1, z1], 0.015 * S, matPrimary, { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot });
            makeStrutBetween(`crane_jib_vert_${b + 1}_${sx > 0 ? 'l' : 'r'}`, [sx * w1, L.jibBaseY, z1], [0, yt1, z1], 0.014 * S, matSecondary, { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot });
        }
    }

    const jibNose = markNamedPart(makeMesh('crane_jib_tip_cap', makeRoundedBox(0.20 * S, 0.18 * S, 0.12 * S, 0.025 * S, 2, smooth), matSecondary));
    jibNose.position.set(0, L.jibBaseY + 0.08 * S, L.jibLen + 0.02 * S);
    turretYawPivot.add(jibNose);

    // Tension cables from Apex to Jib & Counter-Jib
    makeStrutBetween('crane_tie_front_1', [0, L.apexY - 0.02 * S, 0.04 * S], [0, jibTopY - 0.02 * S, L.jibLen * 0.56], L.rCable, matMetal, { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot });
    makeStrutBetween('crane_tie_front_2', [0, L.apexY - 0.02 * S, 0.04 * S], [0, jibTopY - 0.045 * S, L.jibLen * 0.92], L.rCable, matMetal, { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot });
    makeStrutBetween('crane_tie_rear_l', [-0.04 * S, L.apexY - 0.02 * S, -0.04 * S], [-L.jibHalfW * 0.9, L.jibBaseY + 0.08 * S, -L.counterLen * 0.85], L.rCable, matMetal, { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot });
    makeStrutBetween('crane_tie_rear_r', [0.04 * S, L.apexY - 0.02 * S, -0.04 * S], [L.jibHalfW * 0.9, L.jibBaseY + 0.08 * S, -L.counterLen * 0.85], L.rCable, matMetal, { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot });

    // 7. Counter-Jib, Stepped Counterweights & Spinning Toy Winch Gear (-Z)
    const counterDeck = markNamedPart(makeMesh('crane_counter_jib', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.09 * S, L.counterLen, 0.022 * S, 2, smooth)), matPrimary));
    counterDeck.position.set(0, L.jibBaseY + 0.04 * S, -L.counterLen * 0.52);
    turretYawPivot.add(counterDeck);

    const cwMain = markNamedPart(makeMesh('crane_counterweight_main', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.24 * S, 0.22 * S, 0.028 * S, 2, smooth)), matRubber));
    cwMain.position.set(0, L.jibBaseY + 0.19 * S, -L.counterLen * 0.84);
    const cwTop = makeMesh('crane_counterweight_cap', makeRoundedBox(0.34 * S, 0.08 * S, 0.18 * S, 0.02 * S, 2, smooth), matSecondary);
    cwTop.position.set(0, L.jibBaseY + 0.34 * S, -L.counterLen * 0.84);
    turretYawPivot.add(cwMain, cwTop);

    const matCounterDecal = makeCanvasDecal('mat_crane_cw_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2B824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#20242C';
        for (let sx = -h; sx < w + h; sx += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 26, 0);
            ctx2d.lineTo(sx + 26 - h, h); ctx2d.lineTo(sx - h, h);
            ctx2d.closePath(); ctx2d.fill();
        }
    }, { width: 256, height: 128 });
    mountSurfaceDecal('crane_cw_back_hazard', cwMain, matCounterDecal, [0.30 * S, 0.14 * S], { face: '-z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: turretYawPivot });

    const winchHousing = makeMesh('crane_winch_housing', makeRoundedBox(0.24 * S, 0.18 * S, 0.22 * S, 0.024 * S, 2, smooth), matSecondary);
    winchHousing.position.set(0, L.winchY - 0.02 * S, L.winchZ);
    turretYawPivot.add(winchHousing);

    const matGauge = makeCanvasDecal('mat_crane_load_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#2E3540';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true });
    mountSurfaceDecal('crane_winch_gauge', winchHousing, matGauge, [0.12 * S, 0.12 * S], { face: '+x', shape: 'circle', offsetUV: [0, 0.01 * S], surfaceOffset: 0.005 * S, parent: turretYawPivot });

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYawPivot, [-0.16 * S, L.winchY, L.winchZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.46), 0.055 * S, 0.009 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('crane_winch_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const hubGeo = makeLatheProfile([[0, -0.05 * S], [0.048 * S, -0.05 * S], [0.048 * S, 0.05 * S], [0, 0.05 * S]], 12);
    hubGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('crane_winch_hub', hubGeo, matMetal));
    hubGeo.dispose();

    // 8. Prismatic Trolley, Hoist Cable, Sculpted Hook & Optional Toy Cargo Block
    const trolleyPivot = markNamedPart(mountPivotAtLocal('trolley_pivot', turretYawPivot, [0, L.trolleyY, L.trolleyStartZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trolleySpan] }, defaultOpenRatio: (trolleyPos - 0.2) / 0.68
    }));
    const trolleyOffset = makeOffsetGroup(trolleyPivot, 'trolley_offset', { pos: [0, 0, L.trolleyTravel] });

    const trolleyBody = markNamedPart(makeMesh('crane_trolley_carriage', bakeConvexEdgeHighlight(makeRoundedBox(L.jibHalfW * 2.25, 0.11 * S, 0.24 * S, 0.022 * S, 2, smooth)), matSecondary));
    trolleyOffset.add(trolleyBody);

    const rollerGeo = makeLatheProfile([[0, -0.02 * S], [0.036 * S, -0.02 * S], [0.036 * S, 0.02 * S], [0, 0.02 * S]], 10);
    rollerGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const roller = makeMesh(`crane_trolley_wheel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matMetal);
            roller.position.set(sx * L.jibHalfW * 1.15, 0.04 * S, sz * 0.075 * S);
            trolleyOffset.add(roller);
        }
    }
    rollerGeo.dispose();

    // Dual hoist cable lines
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `crane_hoist_cable_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.032 * S, -0.03 * S, 0],
            [sx * 0.032 * S, L.hookBlockY + 0.04 * S, 0],
            L.rCable, matRubber, { embed: 0.015 * S, radialSeg: 6, parent: trolleyOffset }
        );
    }

    // Chunky toy hook pulley block + J-hook
    const hookBlock = markNamedPart(makeMesh('crane_hook_block', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.13 * S, 0.11 * S, 0.024 * S, 2, smooth)), matPrimary));
    hookBlock.position.set(0, L.hookBlockY, 0);
    const hookSwivel = makeMesh('crane_hook_swivel', makeLatheProfile([[0, -0.04 * S], [0.032 * S, -0.04 * S], [0.032 * S, 0.02 * S], [0, 0.02 * S]], 10), matMetal);
    hookSwivel.position.set(0, L.hookBlockY - 0.06 * S, 0);
    trolleyOffset.add(hookBlock, hookSwivel);

    const hookPts = [
        [0, L.hookBlockY - 0.07 * S, 0],
        [0, L.hookBlockY - 0.11 * S, 0.015 * S],
        [0, L.hookBlockY - 0.16 * S, 0.048 * S],
        [0, L.hookBlockY - 0.19 * S, 0.005 * S],
        [0, L.hookBlockY - 0.175 * S, -0.048 * S],
        [0, L.hookBlockY - 0.135 * S, -0.056 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.020 * S, 0.022 * S, 0.024 * S, 0.024 * S, 0.019 * S, 0.013 * S], 14, 8);
    trolleyOffset.add(markNamedPart(makeMesh('crane_j_hook', hookGeo, matMetal)));
    hookGeo.dispose();

    // Optional suspended toy building block (structure knob)
    if (L.hasCargoBlock) {
        const cargoY = L.hookSaddleY - 0.15 * S;
        const cargoBlock = markNamedPart(makeMesh('crane_toy_cargo_block', bakeConvexEdgeHighlight(makeRoundedBox(L.cargoW, L.cargoH, L.cargoD, 0.022 * S, 2, smooth)), matCargo));
        cargoBlock.position.set(0, cargoY, 0);
        trolleyOffset.add(cargoBlock);

        const studGeo = makeLatheProfile([[0, 0], [L.rStud, 0], [L.rStud, 0.026 * S], [L.rStud * 0.85, 0.032 * S], [0, 0.032 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const stud = makeMesh(`crane_cargo_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matCargo);
                stud.position.set(sx * 0.058 * S, cargoY + L.cargoH * 0.5 - 0.004 * S, sz * 0.042 * S);
                trolleyOffset.add(stud);
            }
        }
        studGeo.dispose();

        // Taut sling straps anchoring the block cleanly to the hook saddle
        const strapAnchorY = cargoY + L.cargoH * 0.44;
        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `crane_cargo_sling_${sx > 0 ? 'l' : 'r'}`,
                [0, L.hookSaddleY - 0.01 * S, 0],
                [sx * (L.cargoW * 0.44), strapAnchorY, 0],
                0.010 * S, matWood, { embed: 0.012 * S, radialSeg: 6, parent: trolleyOffset }
            );
        }
    }

    boltGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('claw_tip', trolleyOffset, [0, L.hookSaddleY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('seat_point_1', turretYawPivot, [L.cabX, L.cabY - 0.06 * S, L.cabZ], [0, 0, 0], { accepts: ['character_driver'] });

    addCollider({
        name: 'col_crane_base_mast', type: 'box', parentNode: animGroup,
        center: [0, L.mastTopY * 0.5, 0],
        halfExtents: [L.baseSpan * 0.5, L.mastTopY * 0.5, L.baseSpan * 0.5],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_crane_jib_assembly', type: 'box', parentNode: turretYawPivot,
        center: [0.06 * S, L.apexY * 0.5, (L.jibLen - L.counterLen) * 0.5],
        halfExtents: [0.46 * S, L.apexY * 0.52, (L.jibLen + L.counterLen) * 0.52],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_crane_hook_load', type: 'box', parentNode: trolleyOffset,
        center: [0, L.hookBlockY * 0.55, 0],
        halfExtents: [0.18 * S, (L.cableDrop + (L.hasCargoBlock ? 0.34 * S : 0.18 * S)) * 0.5, 0.16 * S],
        layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}