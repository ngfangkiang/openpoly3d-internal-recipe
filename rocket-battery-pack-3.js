// Asset: rocket_battery_pack | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Twin-Cell Sci-Fi Rocket Power Pack
export const meta = {
    id: 'rocket_battery_pack',
    name: 'Rocket Battery Pack',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'energy_recharge', 'thruster_fuel'],
    sceneTags: ['rocket', 'battery', 'pack', 'powerup', 'pickup', 'scifi', 'space', 'energy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_amber', options: ['orbital_amber', 'ion_cyan', 'plasma_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chargeLevel: { type: 'number', group: 'proportion', default: 0.80, min: 0.25, max: 1.00, step: 0.05 },
        packHeight: { type: 'number', group: 'proportion', default: 1.00, min: 0.85, max: 1.20, step: 0.05 },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.00, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Booster Pack',
            values: { colorway: 'orbital_amber', accentColor: '', chargeLevel: 0.80, packHeight: 1.00, hasRollCage: true, nightMode: false, scale: 1.00 }
        },
        compact_min: {
            label: 'Reserve Ion Cell',
            values: { colorway: 'ion_cyan', accentColor: '', chargeLevel: 0.35, packHeight: 0.85, hasRollCage: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Overcharged Heavy Cell',
            values: { colorway: 'plasma_crimson', accentColor: '', chargeLevel: 1.00, packHeight: 1.20, hasRollCage: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Ion Surge',
            values: { colorway: 'ion_cyan', accentColor: '#00E5FF', chargeLevel: 0.90, packHeight: 1.05, hasRollCage: true, nightMode: true, scale: 1.00 }
        },
        alt_silhouette: {
            label: 'Stripped Core Unit',
            values: { colorway: 'orbital_amber', accentColor: '#FF3B6B', chargeLevel: 0.65, packHeight: 0.95, hasRollCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['thruster_fuel_canister', 'orbital_repair_kit', 'plasma_shield_cell', 'jetpack_booster_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeRecessedPanel,
        makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_amber', 'ion_cyan', 'plasma_crimson'], 'orbital_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chargeLevel = clamp(options.chargeLevel, 0.25, 1.00, 0.80);
    const packHeight = clamp(options.packHeight, 0.85, 1.20, 1.00);
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.00);

    setAppliedOptions({ colorway, accentColor, chargeLevel, packHeight, hasRollCage, nightMode, scale: S });

    const rarityMap = { orbital_amber: 'rare', ion_cyan: 'epic', plasma_crimson: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[colorway] || 'epic',
        hostRoleTrack: 'scifi_trooper'
    });

    const PALETTES = {
        orbital_amber: {
            chassis: '#E8EEF4',
            armor: '#D96B27',
            rubber: '#2B313A',
            metal: '#B8C4D0',
            brass: '#D4A24C',
            plasma: '#FF9E2C',
            code: 'RK-88A'
        },
        ion_cyan: {
            chassis: '#3E4959',
            armor: '#2F6FD6',
            rubber: '#232830',
            metal: '#C4D0DC',
            brass: '#D4A24C',
            plasma: '#00E5FF',
            code: 'ION-42'
        },
        plasma_crimson: {
            chassis: '#343A46',
            armor: '#C93B4B',
            rubber: '#22262E',
            metal: '#B2BECB',
            brass: '#E2B24E',
            plasma: '#FF3B6B',
            code: 'PLX-99'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_amber;
    const plasmaHex = resolveHex(accentColor, pal.plasma);

    const L = strictLayout({
        S,
        packHeight,
        chargeLevel,
        footH: 0.022 * S,
        baseW: 0.300 * S,
        baseH: 0.044 * S,
        baseD: 0.190 * S,
        coreW: 0.168 * S,
        coreH: 0.270 * S * packHeight,
        coreD: 0.162 * S,
        coreY0: 0.056 * S,
        crownW: 0.256 * S,
        crownH: 0.046 * S,
        crownD: 0.172 * S,
        cellOffsetX: 0.122 * S,
        rCellCap: 0.054 * S,
        rCellGlass: 0.047 * S,
        rCellCore: 0.036 * S,
        cellBotY: 0.056 * S,
        cellSpanH: 0.256 * S * packHeight,
        bayW: 0.106 * S,
        bayH: 0.118 * S * packHeight,
        bayD: 0.034 * S,
        bayBorder: 0.014 * S,
        bayRecess: 0.018 * S,
        plateW: 0.124 * S,
        plateH: 0.054 * S,
        plateD: 0.016 * S,
        handleH: 0.068 * S,
        rHandle: 0.013 * S,
        rCage: 0.0085 * S,
        rBolt: 0.008 * S,
        rTerminal: 0.014 * S
    });

    const coreCenterY = L.coreY0 + L.coreH * 0.5;
    const crownCenterY = L.coreY0 + L.coreH + L.crownH * 0.42;
    const crownTopY = crownCenterY + L.crownH * 0.5;
    const cellGlassBotY = L.cellBotY + 0.040 * S;
    const cellGlassTopY = L.cellBotY + L.cellSpanH - 0.038 * S;
    const cellGlassH = Math.max(0.08 * S, cellGlassTopY - cellGlassBotY);
    const totalH = crownTopY + L.handleH;

    const matChassis = makeMat('mat_pack_chassis', 'primary_surface', {
        color: pal.chassis,
        roughness: 0.44,
        metalness: 0.14,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_pack_armor', 'secondary_trim', {
        color: pal.armor,
        roughness: 0.46,
        metalness: 0.08,
        aoMode: 'warm'
    });
    const matRubber = makeMat('mat_pack_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matMetal = makeMat('mat_pack_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_pack_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_pack_glass', 'glass_clear', {
        color: '#D8F3FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.36,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matPlasma = makeMat('mat_pack_plasma', 'emissive_core', {
        color: plasmaHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: plasmaHex,
        emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: plasmaHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: plasmaHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matLedDim = makeMat('mat_pack_led_dim', 'secondary_trim', {
        color: '#2A333E',
        roughness: 0.38,
        metalness: 0.12
    });

    const matFrontDecal = makeCanvasDecal('mat_pack_front_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1B222C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = plasmaHex;
        ctx.fillRect(24, 24, 18, h - 48);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.code, 58, h * 0.36, w - 150);
        ctx.fillStyle = '#9FB2C8';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('THRUSTER CELL · 480V', 58, h * 0.72, w - 150);
        ctx.fillStyle = plasmaHex;
        ctx.beginPath();
        ctx.moveTo(w - 58, 28);
        ctx.lineTo(w - 30, h * 0.56);
        ctx.lineTo(w - 48, h * 0.56);
        ctx.lineTo(w - 40, h - 26);
        ctx.lineTo(w - 86, h * 0.48);
        ctx.lineTo(w - 66, h * 0.48);
        ctx.closePath();
        ctx.fill();
    }, {
        width: 512,
        height: 224,
        roughness: 0.34,
        metalness: 0.10,
        transparent: false,
        dayEmissive: '#101820',
        dayEmissiveIntensity: 0.12,
        nightEmissive: plasmaHex,
        nightEmissiveIntensity: 0.32,
        nightUseAccent: true
    });

    const matRearDecal = makeCanvasDecal('mat_pack_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E242E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A82E';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 44, 0);
            ctx.lineTo(i * 44 + 22, 0);
            ctx.lineTo(i * 44 + 4, 24);
            ctx.lineTo(i * 44 - 18, 24);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#DCE6F2';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAUTION · HIGH OUTPUT', w * 0.5, h * 0.54, w - 36);
        ctx.fillStyle = '#8FA0B5';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('DOCK LOCK ENGAGED', w * 0.5, h * 0.80, w - 36);
    }, {
        width: 256,
        height: 128,
        roughness: 0.42,
        metalness: 0.08,
        transparent: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_amber;
        const glow = rHex(applied.accentColor, p.plasma);
        if (matByName.mat_pack_chassis) matByName.mat_pack_chassis.color.set(p.chassis);
        if (matByName.mat_pack_armor) matByName.mat_pack_armor.color.set(p.armor);
        if (matByName.mat_pack_rubber) matByName.mat_pack_rubber.color.set(p.rubber);
        if (matByName.mat_pack_metal) matByName.mat_pack_metal.color.set(p.metal);
        if (matByName.mat_pack_brass) matByName.mat_pack_brass.color.set(p.brass);
        if (matByName.mat_pack_plasma) {
            matByName.mat_pack_plasma.color.set(glow);
            setDayEmissive(matByName.mat_pack_plasma, glow, 0.42);
            setNightEmissive(matByName.mat_pack_plasma, glow, 1.45);
        }
        if (matByName.mat_pack_front_decal) {
            setNightEmissive(matByName.mat_pack_front_decal, glow, 0.32);
        }
    });

    // 1. Grounded Shock-Absorbing Plinth Base & Corner Rubber Feet
    const footGeo = makeRoundedBox(0.064 * S, L.footH, 0.056 * S, 0.008 * S, 2, 2.4);
    for (const [fi, fx, fz] of [
        ['fl', -L.baseW * 0.36, L.baseD * 0.32],
        ['fr', L.baseW * 0.36, L.baseD * 0.32],
        ['rl', -L.baseW * 0.36, -L.baseD * 0.32],
        ['rr', L.baseW * 0.36, -L.baseD * 0.32]
    ]) {
        const foot = makeMesh(`pack_rubber_foot_${fi}`, footGeo, matRubber);
        foot.position.set(fx, L.footH * 0.5, fz);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, 2.5, 0.96));
    const baseMesh = markNamedPart(makeMesh('pack_base_plinth', baseGeo, matRubber));
    baseMesh.position.set(0, L.footH + L.baseH * 0.42, 0);
    animGroup.add(baseMesh);
    baseGeo.dispose();

    const skidTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.88, 0.016 * S, L.baseD + 0.014 * S, 0.005 * S, 1, 2.4));
    const skidTrim = makeMesh('pack_base_trim_band', skidTrimGeo, matArmor);
    skidTrim.position.set(0, L.footH + L.baseH * 0.55, 0);
    animGroup.add(skidTrim);
    skidTrimGeo.dispose();

    // 2. Central Armored Battery Housing & Upper Header Crown
    const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW, L.coreH, L.coreD, 0.018 * S, 2, 2.6, 0.95));
    const coreMesh = markNamedPart(makeMesh('pack_core_housing', coreGeo, matChassis));
    coreMesh.position.set(0, coreCenterY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coreW + 0.018 * S, 0.030 * S, L.coreD + 0.016 * S, 0.008 * S, 2, 2.4));
    const beltMesh = makeMesh('pack_waist_armor_belt', beltGeo, matArmor);
    beltMesh.position.set(0, L.coreY0 + L.coreH * 0.20, 0);
    animGroup.add(beltMesh);
    beltGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.014 * S, 2, 2.5, 0.92));
    const crownMesh = markNamedPart(makeMesh('pack_top_crown', crownGeo, matArmor));
    crownMesh.position.set(0, crownCenterY, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const crownDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW * 0.82, 0.014 * S, L.crownD * 0.80, 0.005 * S, 1, 2.4));
    const crownDeck = makeMesh('pack_crown_plate', crownDeckGeo, matMetal);
    crownDeck.position.set(0, crownTopY + 0.002 * S, 0);
    animGroup.add(crownDeck);
    crownDeckGeo.dispose();

    // 3. Front Recessed Energy Core Bay + Spinning Core Pivot + Telemetry Plate + Charge LEDs
    const bayZ = L.coreD * 0.5 + L.bayD * 0.5 - 0.006 * S;
    const bayCenterY = L.coreY0 + L.coreH * 0.44;
    const frontBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW, L.bayH, L.bayD, L.bayBorder, L.bayRecess, 0.004 * S, { face: '+z' }));
    const frontBay = markNamedPart(makeMesh('pack_core_recess_bay', frontBayGeo, matRubber));
    frontBay.position.set(0, bayCenterY, bayZ);
    animGroup.add(frontBay);
    frontBayGeo.dispose();

    const corePivotZ = bayZ + L.bayD * 0.5 - L.bayRecess * 0.42;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, bayCenterY, corePivotZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });
    const crystalRaw = new THREE.OctahedronGeometry(0.022 * S, 0);
    crystalRaw.scale(0.85, 1.45, 0.65);
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(crystalRaw));
    corePivot.add(markNamedPart(makeMesh('pack_energy_core_crystal', crystalGeo, matPlasma, false)));
    crystalGeo.dispose();

    const coreRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.024 * S, -0.006 * S], [0.032 * S, -0.004 * S], [0.032 * S, 0.004 * S], [0.024 * S, 0.006 * S]
    ], 12));
    corePivot.add(makeMesh('pack_core_induction_ring', coreRingGeo, matBrass));
    coreRingGeo.dispose();

    const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.005 * S, 1, 2.4));
    const frontPlate = markNamedPart(makeMesh('pack_front_plate', frontPlateGeo, matMetal));
    frontPlate.position.set(0, L.coreY0 + L.coreH * 0.84, L.coreD * 0.5 + L.plateD * 0.5 - 0.004 * S);
    animGroup.add(frontPlate);
    frontPlateGeo.dispose();

    mountSurfaceDecal('pack_front_telemetry', frontPlate, matFrontDecal, [L.plateW * 0.88, L.plateH * 0.80], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const ledGeo = makeRoundedBox(0.018 * S, 0.009 * S, 0.010 * S, 0.0025 * S, 1, 2.2);
    const litCount = Math.max(1, Math.min(4, Math.round(chargeLevel * 4)));
    for (let i = 0; i < 4; i++) {
        const lx = (-1.5 + i) * 0.026 * S;
        const isLit = i < litCount;
        const led = makeMesh(`pack_charge_led_${i + 1}`, ledGeo, isLit ? matPlasma : matLedDim, false);
        led.position.set(lx, L.coreY0 + L.coreH * 0.14, L.coreD * 0.5 + 0.006 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 4. Twin Rocket Booster Fuel Cells (Left & Right) with Nozzle Base, Sight-Glass & Inner Plasma Rod
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCellCap * 1.04, 0],
        [L.rCellCap * 0.94, 0.016 * S],
        [L.rCellCap * 0.82, 0.026 * S],
        [L.rCellCap * 0.98, 0.042 * S],
        [0, 0.042 * S]
    ], 16));
    const topConeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rCellCap * 1.00, 0],
        [L.rCellCap * 0.92, 0.022 * S],
        [L.rCellCap * 0.68, 0.044 * S],
        [L.rCellCap * 0.34, 0.056 * S],
        [0, 0.058 * S]
    ], 16));
    const glassTubeGeo = makeLatheProfile([
        [L.rCellGlass * 0.88, 0],
        [L.rCellGlass, 0],
        [L.rCellGlass, cellGlassH],
        [L.rCellGlass * 0.88, cellGlassH]
    ], 18);

    const plasmaMinY = 0.014 * S;
    const plasmaH = Math.max(0.024 * S, (cellGlassH - 0.028 * S) * chargeLevel);
    const plasmaRodGeo = makeLatheProfile([
        [0, plasmaMinY],
        [L.rCellCore * 0.86, plasmaMinY],
        [L.rCellCore, plasmaMinY + 0.010 * S],
        [L.rCellCore, plasmaMinY + plasmaH - 0.010 * S],
        [L.rCellCore * 0.82, plasmaMinY + plasmaH],
        [0, plasmaMinY + plasmaH]
    ], 16);

    const cellClampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCellGlass * 0.98, -0.008 * S],
        [L.rCellCap * 1.05, -0.006 * S],
        [L.rCellCap * 1.05, 0.006 * S],
        [L.rCellGlass * 0.98, 0.008 * S]
    ], 16));

    const bridgeGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.4);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const cx = sgn * L.cellOffsetX;

        const nozzle = markNamedPart(makeMesh(`pack_cell_nozzle_${side}`, nozzleGeo, matMetal));
        nozzle.position.set(cx, L.cellBotY, 0);
        animGroup.add(nozzle);

        const cone = markNamedPart(makeMesh(`pack_cell_nose_${side}`, topConeGeo, matArmor));
        cone.position.set(cx, cellGlassTopY - 0.004 * S, 0);
        animGroup.add(cone);

        const glass = markNamedPart(makeMesh(`pack_cell_glass_${side}`, glassTubeGeo, matGlass, false));
        glass.position.set(cx, cellGlassBotY, 0);
        animGroup.add(glass);

        const rod = markNamedPart(makeMesh(`pack_cell_plasma_${side}`, plasmaRodGeo, matPlasma, false));
        rod.position.set(cx, cellGlassBotY, 0);
        animGroup.add(rod);

        const midClamp = makeMesh(`pack_cell_mid_ring_${side}`, cellClampGeo, matBrass);
        midClamp.position.set(cx, cellGlassBotY + cellGlassH * 0.50, 0);
        animGroup.add(midClamp);

        const topBridge = makeMesh(`pack_cell_bridge_top_${side}`, bridgeGeo, matMetal);
        topBridge.position.set(sgn * (L.coreW * 0.44), cellGlassTopY + 0.008 * S, 0);
        animGroup.add(topBridge);

        const botBridge = makeMesh(`pack_cell_bridge_bot_${side}`, bridgeGeo, matMetal);
        botBridge.position.set(sgn * (L.coreW * 0.44), L.cellBotY + 0.022 * S, 0);
        animGroup.add(botBridge);
    }
    nozzleGeo.dispose();
    topConeGeo.dispose();
    glassTubeGeo.dispose();
    plasmaRodGeo.dispose();
    cellClampGeo.dispose();
    bridgeGeo.dispose();

    // 5. Top Carry Handle, High-Voltage Brass Terminals & Asymmetric Relief Conduit
    const handlePts = [
        [-0.088 * S, crownTopY - 0.008 * S, 0],
        [-0.088 * S, crownTopY + L.handleH * 0.72, 0],
        [-0.060 * S, crownTopY + L.handleH, 0],
        [0.060 * S, crownTopY + L.handleH, 0],
        [0.088 * S, crownTopY + L.handleH * 0.72, 0],
        [0.088 * S, crownTopY - 0.008 * S, 0]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, L.rHandle, 16, 8));
    animGroup.add(markNamedPart(makeMesh('pack_carry_handle', handleGeo, matMetal)));
    handleGeo.dispose();

    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.032 * S, 0.034 * S, 0.010 * S, 2, 2.4));
    const gripMesh = makeMesh('pack_handle_grip', gripGeo, matRubber);
    gripMesh.position.set(0, crownTopY + L.handleH, 0);
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const termGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTerminal * 1.15, 0],
        [L.rTerminal * 1.15, 0.010 * S],
        [L.rTerminal * 0.78, 0.014 * S],
        [L.rTerminal * 0.95, 0.028 * S],
        [L.rTerminal * 0.72, 0.034 * S],
        [0, 0.034 * S]
    ], 12));
    for (const [ti, tx] of [['pos', -0.044 * S], ['neg', 0.044 * S]]) {
        const post = makeMesh(`pack_terminal_${ti}`, termGeo, matBrass);
        post.position.set(tx, crownTopY - 0.002 * S, 0.036 * S);
        animGroup.add(post);
    }
    termGeo.dispose();

    // Asymmetric Pressure Valve + Braided Power Conduit on +X Shoulder (Hero Asymmetry)
    const valveGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]
    ], 10));
    const valveMesh = makeMesh('pack_pressure_valve', valveGeo, matBrass);
    valveMesh.position.set(0.056 * S, crownTopY - 0.002 * S, -0.036 * S);
    animGroup.add(valveMesh);
    valveGeo.dispose();

    const conduitPts = [
        [0.056 * S, crownTopY + 0.012 * S, -0.036 * S],
        [0.096 * S, crownTopY + 0.018 * S, -0.052 * S],
        [0.122 * S, cellGlassTopY + 0.022 * S, -0.034 * S],
        [0.122 * S, cellGlassTopY + 0.012 * S, -0.006 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.0075 * S, 12, 8);
    animGroup.add(makeMesh('pack_power_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    // 6. Back-3/4 Polish: Recessed Heat-Sink Radiator, Mounting Latches & Spec Plate
    const rearBayZ = -L.coreD * 0.5 - L.bayD * 0.5 + 0.006 * S;
    const rearBayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bayW * 1.12, L.bayH * 1.05, L.bayD, L.bayBorder, L.bayRecess, 0.004 * S, { face: '-z' }));
    const rearBay = markNamedPart(makeMesh('pack_rear_radiator_bay', rearBayGeo, matRubber));
    rearBay.position.set(0, L.coreY0 + L.coreH * 0.42, rearBayZ);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const finGeo = makeRoundedBox(L.bayW * 0.86, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const fy = L.coreY0 + L.coreH * (0.28 + i * 0.095);
        const fin = makeMesh(`pack_radiator_fin_${i + 1}`, finGeo, matMetal);
        fin.position.set(0, fy, -L.coreD * 0.5 - 0.014 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW * 0.88, L.plateH * 0.85, L.plateD, 0.005 * S, 1, 2.4));
    const rearPlate = makeMesh('pack_rear_plate', rearPlateGeo, matMetal);
    rearPlate.position.set(0, L.coreY0 + L.coreH * 0.84, -L.coreD * 0.5 - L.plateD * 0.5 + 0.004 * S);
    animGroup.add(rearPlate);
    rearPlateGeo.dispose();

    mountSurfaceDecal('pack_rear_spec_plate', rearPlate, matRearDecal, [L.plateW * 0.78, L.plateH * 0.72], {
        face: '-z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const latchGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    for (const [li, lx] of [['l', -0.056 * S], ['r', 0.056 * S]]) {
        const latch = makeMesh(`pack_dock_latch_${li}`, latchGeo, matBrass);
        latch.position.set(lx, L.coreY0 + L.coreH * 0.16, -L.coreD * 0.5 - 0.008 * S);
        animGroup.add(latch);
    }
    latchGeo.dispose();

    // 7. Tertiary Chunky 1.5x Hex Bolts on Front & Rear Housing Corners
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bx, by, bz] of [
        ['fl_t', -L.coreW * 0.39, L.coreY0 + L.coreH * 0.88, L.coreD * 0.5 + 0.003 * S],
        ['fr_t', L.coreW * 0.39, L.coreY0 + L.coreH * 0.88, L.coreD * 0.5 + 0.003 * S],
        ['fl_b', -L.coreW * 0.39, L.coreY0 + L.coreH * 0.08, L.coreD * 0.5 + 0.003 * S],
        ['fr_b', L.coreW * 0.39, L.coreY0 + L.coreH * 0.08, L.coreD * 0.5 + 0.003 * S],
        ['rl_t', -L.coreW * 0.39, L.coreY0 + L.coreH * 0.88, -L.coreD * 0.5 - 0.003 * S],
        ['rr_t', L.coreW * 0.39, L.coreY0 + L.coreH * 0.88, -L.coreD * 0.5 - 0.003 * S]
    ]) {
        const bolt = makeMesh(`pack_hex_bolt_${bi}`, boltGeo, matMetal);
        bolt.position.set(bx, by, bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 8. Structure Knob (hasRollCage): Tubular Bumper Cage & Rocket Stabilizer Fins
    if (hasRollCage) {
        const outerCageX = L.cellOffsetX + L.rCellCap + 0.018 * S;
        const cageBotY = L.footH + L.baseH * 0.52;
        const cageTopY = crownCenterY + 0.006 * S;
        const cageZOff = L.rCellCap * 0.72;

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const hoopPts = [
                [sgn * (L.baseW * 0.42), cageBotY, cageZOff],
                [sgn * outerCageX, cageBotY + 0.018 * S, cageZOff],
                [sgn * (outerCageX + 0.006 * S), coreCenterY, cageZOff * 0.92],
                [sgn * outerCageX, cageTopY - 0.014 * S, cageZOff * 0.82],
                [sgn * (L.crownW * 0.44), cageTopY, cageZOff * 0.72]
            ];
            const frontBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(hoopPts, L.rCage, 14, 8));
            animGroup.add(markNamedPart(makeMesh(`pack_roll_cage_front_${side}`, frontBarGeo, matMetal)));
            frontBarGeo.dispose();

            const rearHoopPts = hoopPts.map(([px, py, pz]) => [px, py, -pz]);
            const rearBarGeo = bakeConvexEdgeHighlight(makeTaperedTube(rearHoopPts, L.rCage, 14, 8));
            animGroup.add(makeMesh(`pack_roll_cage_rear_${side}`, rearBarGeo, matMetal));
            rearBarGeo.dispose();

            const finPts = [
                [0, 0],
                [0.044 * S, 0.012 * S],
                [0.036 * S, 0.056 * S],
                [0.008 * S, 0.118 * S * packHeight],
                [0, 0.118 * S * packHeight]
            ];
            const finExtrudeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.012 * S, 0.003 * S, {
                axis: 'z',
                cornerRadius: 0.005 * S,
                bevelSegments: 2
            }));
            const finMesh = markNamedPart(makeMesh(`pack_stabilizer_fin_${side}`, finExtrudeGeo, matArmor));
            finMesh.position.set(sgn * (L.cellOffsetX + L.rCellCap * 0.88), L.cellBotY + 0.018 * S, 0);
            if (sgn < 0) finMesh.rotation.y = Math.PI;
            animGroup.add(finMesh);
            finExtrudeGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('pipe_port', animGroup, [0.056 * S, crownTopY + 0.022 * S, -0.036 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_rocket_battery_pack', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}