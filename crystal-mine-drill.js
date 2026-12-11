// Asset: crystal_mine_drill | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'crystal_mine_drill',
    name: 'Crystal Mine Drill',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports', 'crystal_extractor'],
    sceneTags: ['drill', 'mining', 'crystal', 'machinery', 'factory', 'industrial', 'excavator'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'hazard_amber',
            options: ['hazard_amber', 'cobalt_extractor', 'obsidian_forge']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        augerFlutes: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasCrystalHopper: { type: 'boolean', group: 'structure', default: true },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Amber Rig',
            values: {
                colorway: 'hazard_amber',
                accentColor: '',
                augerFlutes: 4,
                hasCrystalHopper: true,
                hasSafetyCage: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Core Borer',
            values: {
                colorway: 'cobalt_extractor',
                accentColor: '',
                augerFlutes: 3,
                hasCrystalHopper: false,
                hasSafetyCage: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Heavy 6-Flute Extractor',
            values: {
                colorway: 'obsidian_forge',
                accentColor: '',
                augerFlutes: 6,
                hasCrystalHopper: true,
                hasSafetyCage: true,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Night Crystal Shift',
            values: {
                colorway: 'cobalt_extractor',
                accentColor: '#00E5FF',
                augerFlutes: 5,
                hasCrystalHopper: true,
                hasSafetyCage: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Open Frame Hopper Rig',
            values: {
                colorway: 'hazard_amber',
                accentColor: '#FF3B6B',
                augerFlutes: 4,
                hasCrystalHopper: true,
                hasSafetyCage: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: [
        'ore_crusher_mill',
        'crystal_conveyor_loader',
        'mine_ventilation_turbine',
        'underground_generator_rig'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, wrapRibbonOnSurface,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'cobalt_extractor', 'obsidian_forge'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const augerFlutes = clampInt(options.augerFlutes, 3, 6, 4);
    const hasCrystalHopper = options.hasCrystalHopper !== undefined ? Boolean(options.hasCrystalHopper) : true;
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, augerFlutes, hasCrystalHopper, hasSafetyCage, nightMode, scale: S });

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
        hazard_amber: {
            armor: '#D98E2B',
            iron: '#3A414A',
            steel: '#B8C4D0',
            brass: '#D4A24C',
            base: '#4C525E',
            rubber: '#282C34',
            crystal: '#00E5FF',
            beacon: '#FF9E2C'
        },
        cobalt_extractor: {
            armor: '#2F6FD6',
            iron: '#343C48',
            steel: '#C4D0DC',
            brass: '#D4A24C',
            base: '#454C58',
            rubber: '#242932',
            crystal: '#38F2C8',
            beacon: '#00E5FF'
        },
        obsidian_forge: {
            armor: '#4A5260',
            iron: '#2C313A',
            steel: '#B0BCC8',
            brass: '#CC923E',
            base: '#3D424C',
            rubber: '#20242B',
            crystal: '#FF3B6B',
            beacon: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const beaconHex = resolveHex(accentColor, pal.beacon);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        baseW: 1.48 * S,
        baseH: 0.18 * S,
        baseD: 1.36 * S,
        deckY: 0.18 * S,
        colHalfX: 0.56 * S,
        colW: 0.24 * S,
        colD: 0.34 * S,
        colH: 1.62 * S,
        crownY: 1.88 * S,
        crownW: 1.52 * S,
        crownH: 0.36 * S,
        crownD: 0.72 * S,
        drillAxisY: 1.18 * S,
        rChuck: 0.25 * S,
        rAugerTop: 0.17 * S,
        rAugerBot: 0.04 * S,
        rCore: 0.21 * S,
        rGear: 0.28 * S,
        rValve: 0.16 * S,
        rGauge: 0.10 * S,
        motorZ: -0.48 * S,
        hopperX: 0.88 * S,
        hopperZ: 0.06 * S,
        portY: 1.12 * S
    });

    const matBase = makeMat('mat_drill_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matRubber = makeMat('mat_drill_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matArmor = makeMat('mat_drill_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.24,
        hdrMetalness: 0.48,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_drill_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matAuger = makeMat('mat_drill_auger', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matBrassZ = makeMat('mat_drill_brass_z', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matBrassY = makeMat('mat_drill_brass_y', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matCrystal = makeMat('mat_drill_crystal', 'emissive_core', {
        color: crystalHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: crystalHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matBeacon = makeMat('mat_drill_beacon', 'emissive_core', {
        color: beaconHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: beaconHex,
        emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const cHex = rHex(applied.accentColor, p.crystal);
        const bHex = rHex(applied.accentColor, p.beacon);
        if (matByName.mat_drill_armor) matByName.mat_drill_armor.color.set(p.armor);
        if (matByName.mat_drill_iron) matByName.mat_drill_iron.color.set(p.iron);
        if (matByName.mat_drill_auger) matByName.mat_drill_auger.color.set(p.steel);
        if (matByName.mat_drill_brass_z) matByName.mat_drill_brass_z.color.set(p.brass);
        if (matByName.mat_drill_brass_y) matByName.mat_drill_brass_y.color.set(p.brass);
        if (matByName.mat_drill_base) matByName.mat_drill_base.color.set(p.base);
        if (matByName.mat_drill_rubber) matByName.mat_drill_rubber.color.set(p.rubber);
        if (matByName.mat_drill_crystal) {
            matByName.mat_drill_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_drill_crystal, cHex, 0.35);
            setNightEmissive(matByName.mat_drill_crystal, cHex, 1.55);
        }
        if (matByName.mat_drill_beacon) {
            matByName.mat_drill_beacon.color.set(bHex);
            setDayEmissive(matByName.mat_drill_beacon, bHex, 0.30);
            setNightEmissive(matByName.mat_drill_beacon, bHex, 1.65);
        }
    });

    // 1. Primary Base Platform, Outriggers & Crystal Vein Seam
    const baseGroup = makeGroup('drill_base_assembly');
    animGroup.add(baseGroup);

    const baseDeck = markNamedPart(makeMesh(
        'drill_base_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, L.smooth)),
        matIron
    ));
    baseDeck.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(baseDeck);

    const boreCollarGeo = makeLatheProfile([
        [0, 0],
        [0.42 * S, 0],
        [0.42 * S, 0.08 * S],
        [0.36 * S, 0.14 * S],
        [0.29 * S, 0.14 * S],
        [0.29 * S, 0.04 * S],
        [0, 0.04 * S]
    ], lodSeg(18, 12));
    const boreCollar = markNamedPart(makeMesh('drill_bore_collar', boreCollarGeo, matArmor));
    boreCollar.position.set(0, L.deckY - 0.015 * S, 0);
    baseGroup.add(boreCollar);
    boreCollarGeo.dispose();

    const rockBedGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * S, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.12, seed: 41
    })));
    const rockBed = markNamedPart(makeMesh('drill_crystal_seam_rock', rockBedGeo, matBase));
    rockBed.position.set(0, L.deckY + 0.04 * S, 0);
    baseGroup.add(rockBed);
    rockBedGeo.dispose();

    const makeCrystalGeo = (rC, hC) => {
        const g = makeLatheProfile([
            [0, 0],
            [rC * 0.85, 0],
            [rC, hC * 0.58],
            [0, hC]
        ], 6);
        return bakeConvexEdgeHighlight(makeFaceted(g));
    };

    const seamShards = [
        { x: 0.17, z: 0.15, r: 0.062, h: 0.25, rx: 0.34, rz: -0.28 },
        { x: -0.18, z: 0.14, r: 0.056, h: 0.22, rx: 0.28, rz: 0.32 },
        { x: 0.16, z: -0.16, r: 0.054, h: 0.21, rx: -0.32, rz: -0.26 },
        { x: -0.16, z: -0.15, r: 0.058, h: 0.24, rx: -0.28, rz: 0.34 },
        { x: 0.02, z: 0.22, r: 0.046, h: 0.18, rx: 0.42, rz: -0.08 }
    ];
    for (let i = 0; i < seamShards.length; i++) {
        const sc = seamShards[i];
        const cg = makeCrystalGeo(sc.r * S, sc.h * S);
        const shard = makeMesh(`drill_seam_crystal_${i + 1}`, cg, matCrystal);
        shard.position.set(sc.x * S, L.deckY + 0.03 * S, sc.z * S);
        shard.rotation.set(sc.rx, i * 0.7, sc.rz);
        baseGroup.add(shard);
        cg.dispose();
    }

    const padGeo = makeRoundedBox(0.28 * S, 0.09 * S, 0.28 * S, 0.022 * S, 2, L.smooth);
    const armGeo = makeRoundedBox(0.20 * S, 0.13 * S, 0.34 * S, 0.02 * S, 2, L.smooth);
    const boltGeo = makeRoundedBox(0.055 * S, 0.038 * S, 0.055 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * 0.86 * S;
            const pz = sz * 0.78 * S;
            const pad = makeMesh(`drill_outrigger_pad_${tag}`, padGeo, matRubber);
            pad.position.set(px, 0.045 * S, pz);
            baseGroup.add(pad);

            const arm = makeMesh(`drill_outrigger_arm_${tag}`, armGeo, matArmor);
            arm.position.set(sx * 0.74 * S, 0.125 * S, sz * 0.66 * S);
            arm.rotation.y = Math.atan2(sx, sz);
            baseGroup.add(arm);

            makeStrutBetween(
                `drill_outrigger_strut_${tag}`,
                [sx * 0.58 * S, L.deckY + 0.34 * S, sz * 0.26 * S],
                [px, 0.08 * S, pz],
                [0.036 * S, 0.044 * S],
                matIron,
                { embed: 0.025 * S, radialSeg: 8, parent: baseGroup }
            );

            const bolt = makeMesh(`drill_pad_bolt_${tag}`, boltGeo, matBrassY);
            bolt.position.set(px, 0.095 * S, pz);
            baseGroup.add(bolt);
        }
    }
    padGeo.dispose();
    armGeo.dispose();
    boltGeo.dispose();

    // 2. Twin-Column Gantry Frame, Crown Gearbox & Rear Power Pack
    const gantryGroup = makeGroup('drill_gantry_assembly');
    animGroup.add(gantryGroup);

    const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.032 * S, 2, L.smooth));
    const colTrimGeo = makeRoundedBox(L.colW + 0.04 * S, 0.14 * S, L.colD + 0.04 * S, 0.02 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(`drill_gantry_col_${tag}`, colGeo, matArmor));
        col.position.set(sx * L.colHalfX, L.deckY + L.colH * 0.5 - 0.02 * S, 0);
        gantryGroup.add(col);

        const colBoot = makeMesh(`drill_col_foot_${tag}`, colTrimGeo, matIron);
        colBoot.position.set(sx * L.colHalfX, L.deckY + 0.06 * S, 0);
        gantryGroup.add(colBoot);

        const colCap = makeMesh(`drill_col_cap_${tag}`, colTrimGeo, matIron);
        colCap.position.set(sx * L.colHalfX, L.deckY + L.colH - 0.06 * S, 0);
        gantryGroup.add(colCap);
    }
    colGeo.dispose();
    colTrimGeo.dispose();

    const crownBox = markNamedPart(makeMesh(
        'drill_crown_gearbox',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.042 * S, 2, L.smooth)),
        matArmor
    ));
    crownBox.position.set(0, L.crownY, 0);
    gantryGroup.add(crownBox);

    const crownCap = makeMesh(
        'drill_crown_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW * 0.84, 0.09 * S, L.crownD * 0.82, 0.024 * S, 2, L.smooth)),
        matIron
    );
    crownCap.position.set(0, L.crownY + L.crownH * 0.5 + 0.035 * S, 0);
    gantryGroup.add(crownCap);

    // Hazard Stencil Decal on Front Crown Header
    const matHazardDecal = makeCanvasDecal('mat_drill_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EAB308';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 24, 0);
            ctx2d.lineTo(x + 24 - h * 0.45, h);
            ctx2d.lineTo(x - h * 0.45, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.strokeStyle = '#EAB308';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(w * 0.14, h * 0.22, w * 0.72, h * 0.56);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CORE DRILL 04', w * 0.5, h * 0.52, w * 0.66);
    }, { width: 512, height: 128, roughness: 0.42, metalness: 0.06, transparent: false });

    mountSurfaceDecal('drill_crown_stencil', crownBox, matHazardDecal, [0.96 * S, 0.22 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        parent: gantryGroup
    });

    // Rear Motor Power Pack, Cooling Fins, Exhaust Stack & Pipe Flanges (back_34 detail)
    const motorHousing = markNamedPart(makeMesh(
        'drill_rear_motor_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.96 * S, 0.42 * S, 0.04 * S, 2, L.smooth)),
        matIron
    ));
    motorHousing.position.set(0, L.deckY + 0.52 * S, L.motorZ);
    gantryGroup.add(motorHousing);

    const finGeo = makeRoundedBox(0.76 * S, 0.036 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`drill_motor_fin_${f + 1}`, finGeo, matArmor);
        fin.position.set(0, L.deckY + 0.22 * S + f * 0.15 * S, L.motorZ - 0.22 * S);
        gantryGroup.add(fin);
    }
    finGeo.dispose();

    const exhaustGeo = makeLatheProfile([
        [0, 0],
        [0.08 * S, 0],
        [0.08 * S, 0.78 * S],
        [0.105 * S, 0.82 * S],
        [0.105 * S, 0.90 * S],
        [0.075 * S, 0.90 * S],
        [0, 0.84 * S]
    ], lodSeg(12, 8));
    const exhaustStack = markNamedPart(makeMesh('drill_exhaust_stack', exhaustGeo, matIron));
    exhaustStack.position.set(-0.28 * S, L.deckY + 0.96 * S, L.motorZ - 0.02 * S);
    gantryGroup.add(exhaustStack);
    exhaustGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.15 * S, 0],
        [0.15 * S, 0.04 * S],
        [0.115 * S, 0.04 * S],
        [0.115 * S, 0.19 * S],
        [0, 0.19 * S]
    ], lodSeg(14, 10));
    for (const sx of [-1, 1]) {
        const port = makeMesh(`drill_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * 0.44 * S, L.portY, L.motorZ);
        gantryGroup.add(port);
    }
    flangeGeo.dispose();

    // Front Control Console (Right Column +Z Face) + Telemetry Screen + Circular Pressure Gauge
    const consoleBox = markNamedPart(makeMesh(
        'drill_control_console',
        makeRecessedPanel(0.32 * S, 0.44 * S, 0.16 * S, 0.032 * S, 0.024 * S, 0.012 * S, { upAxis: '+z' }),
        matIron
    ));
    consoleBox.position.set(-L.colHalfX, L.deckY + 0.84 * S, L.colD * 0.5 + 0.07 * S);
    gantryGroup.add(consoleBox);

    const matScreen = makeCanvasDecal('mat_drill_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = crystalHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = crystalHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('RPM 42', 22, 48, w - 44);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = '20px sans-serif';
        ctx2d.fillText('VEIN LOCK', 22, 82, w - 44);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? crystalHex : '#FF9E2C';
            ctx2d.fillRect(22 + b * 42, 118 + (4 - b) * 14, 28, 100 - (4 - b) * 14);
        }
    }, {
        width: 256,
        height: 256,
        transparent: false,
        roughness: 0.18,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('drill_telemetry_display', consoleBox, matScreen, [0.22 * S, 0.24 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.024 * S,
        offsetUV: [0, 0.04 * S],
        surfaceOffset: 0.0045 * S,
        parent: gantryGroup
    });

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.055 * S],
        [L.rGauge * 0.88, 0.065 * S],
        [0, 0.065 * S]
    ], lodSeg(16, 12));
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('drill_pressure_gauge_body', gaugeBodyGeo, matBrassZ));
    gaugeBody.position.set(L.colHalfX, L.deckY + 0.94 * S, L.colD * 0.5 - 0.01 * S);
    gantryGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_drill_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E2E8F0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = beaconHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.20,
        dayEmissive: beaconHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: beaconHex,
        nightEmissiveIntensity: 1.15
    });
    const gaugeCapDia = L.rGauge * 1.76 * 0.90;
    mountSurfaceDecal('drill_pressure_gauge_face', gaugeBody, matGaugeDial, [gaugeCapDia, gaugeCapDia], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: gantryGroup
    });

    // 3. Hero Rotary Auger Drill Assembly (Y-Axis Spinning Rotor, Centered at Local [0,0,0])
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drillAxisY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const chuckGeo = makeLatheProfile([
        [0, 0.56 * S],
        [L.rChuck * 0.78, 0.56 * S],
        [L.rChuck * 0.96, 0.48 * S],
        [L.rChuck, 0.30 * S],
        [L.rChuck * 0.86, 0.24 * S],
        [L.rChuck * 0.86, 0.14 * S],
        [0, 0.14 * S]
    ], lodSeg(18, 12));
    rotorPivot.add(markNamedPart(makeMesh('drill_drive_chuck', chuckGeo, matAuger)));
    chuckGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, -0.98 * S],
        [L.rAugerBot, -0.84 * S],
        [L.rAugerTop * 0.82, -0.42 * S],
        [L.rAugerTop, 0.18 * S],
        [0, 0.18 * S]
    ], lodSeg(16, 12));
    rotorPivot.add(markNamedPart(makeMesh('drill_auger_shaft', shaftGeo, matAuger)));
    shaftGeo.dispose();

    // Helical Cutting Flutes (Driven by augerFlutes knob: 3..6)
    const yFluteBot = -0.86 * S;
    const yFluteTop = 0.12 * S;
    for (let f = 0; f < augerFlutes; f++) {
        const startDeg = (f * 360) / augerFlutes;
        const fluteGeo = wrapRibbonOnSurface(
            (_y, t) => L.rAugerBot + (L.rAugerTop - L.rAugerBot) * (0.28 + 0.72 * t) + 0.048 * S * Math.sin(t * Math.PI * 0.88),
            yFluteBot,
            yFluteTop,
            {
                turns: 1.45,
                samples: lodSeg(26, 18),
                thickness: 0.042 * S,
                width: 0.058 * S,
                embed: 0.018 * S,
                startDeg,
                profile: 'ribbon'
            }
        );
        rotorPivot.add(makeMesh(`drill_auger_flute_${f + 1}`, bakeConvexEdgeHighlight(fluteGeo), matAuger));
        fluteGeo.dispose();
    }

    // Carbide Nose Cutting Teeth
    const toothGeo = makeRoundedBox(0.036 * S, 0.075 * S, 0.036 * S, 0.008 * S, 1, 2.4);
    for (let t = 0; t < augerFlutes; t++) {
        const ang = (t * Math.PI * 2) / augerFlutes;
        const tooth = makeMesh(`drill_carbide_tooth_${t + 1}`, toothGeo, matBrassY);
        tooth.position.set(Math.cos(ang) * 0.075 * S, -0.78 * S, Math.sin(ang) * 0.075 * S);
        tooth.rotation.y = -ang;
        rotorPivot.add(tooth);
    }
    toothGeo.dispose();

    // Resonant Energy Core (Standard core_pivot under rotor_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0.34 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S],
        [L.rCore, -0.05 * S],
        [L.rCore * 1.04, 0.05 * S],
        [0, 0.14 * S]
    ], 8)));
    corePivot.add(markNamedPart(makeMesh('drill_resonant_core', coreCrystalGeo, matCrystal)));
    coreCrystalGeo.dispose();

    const clampGeo = makeRoundedBox(0.055 * S, 0.24 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    for (let c = 0; c < 4; c++) {
        const ang = (c * Math.PI) * 0.5 + Math.PI * 0.25;
        const clampBar = makeMesh(`drill_core_clamp_${c + 1}`, clampGeo, matBrassY);
        clampBar.position.set(Math.cos(ang) * (L.rCore + 0.015 * S), 0, Math.sin(ang) * (L.rCore + 0.015 * S));
        clampBar.rotation.y = -ang;
        corePivot.add(clampBar);
    }
    clampGeo.dispose();

    // 4. Secondary Side Drive Gear (Z-Axis Rotary, Outside Auger Sweep)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.colHalfX - 0.10 * S, L.crownY - 0.04 * S, 0.38 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
        0.095 * S,
        0.012 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('drill_side_drive_gear', cogGeo, matBrassZ)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.07 * S],
        [0.095 * S, -0.07 * S],
        [0.095 * S, 0.07 * S],
        [0, 0.07 * S]
    ], lodSeg(12, 8));
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('drill_side_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // 5. Optional Structure Knob: Side Crystal Hopper Chute (+X Hero Asymmetry)
    let hopperGroup = null;
    if (hasCrystalHopper) {
        hopperGroup = makeGroup('drill_hopper_assembly');
        animGroup.add(hopperGroup);

        const hopperBin = markNamedPart(makeMesh(
            'drill_crystal_hopper',
            bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.44 * S, 0.56 * S, 0.036 * S, 2, L.smooth, 1.18)),
            matArmor
        ));
        hopperBin.position.set(L.hopperX, L.deckY + 0.56 * S, L.hopperZ);
        hopperGroup.add(hopperBin);

        const hopperRim = makeMesh(
            'drill_hopper_rim',
            makeRoundedBox(0.62 * S, 0.065 * S, 0.66 * S, 0.016 * S, 2, L.smooth),
            matIron
        );
        hopperRim.position.set(L.hopperX, L.deckY + 0.78 * S, L.hopperZ);
        hopperGroup.add(hopperRim);

        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `drill_hopper_leg_${sz > 0 ? 'f' : 'b'}`,
                [L.hopperX - 0.14 * S, L.deckY + 0.36 * S, L.hopperZ + sz * 0.18 * S],
                [L.hopperX - 0.18 * S, L.deckY - 0.02 * S, L.hopperZ + sz * 0.22 * S],
                [0.042 * S, 0.048 * S],
                matIron,
                { embed: 0.02 * S, radialSeg: 8, parent: hopperGroup }
            );
            makeStrutBetween(
                `drill_hopper_brace_${sz > 0 ? 'f' : 'b'}`,
                [L.colHalfX + 0.08 * S, L.deckY + 0.68 * S, sz * 0.12 * S],
                [L.hopperX - 0.18 * S, L.deckY + 0.56 * S, L.hopperZ + sz * 0.16 * S],
                0.032 * S,
                matIron,
                { embed: 0.02 * S, radialSeg: 8, parent: hopperGroup }
            );
        }

        const chuteGeo = makeTaperedTube([
            [0.32 * S, L.deckY + 0.14 * S, 0.04 * S],
            [0.58 * S, L.deckY + 0.34 * S, 0.06 * S],
            [L.hopperX - 0.06 * S, L.deckY + 0.64 * S, L.hopperZ]
        ], [0.075 * S, 0.070 * S, 0.065 * S], lodSeg(12, 8), lodSeg(10, 8));
        hopperGroup.add(markNamedPart(makeMesh('drill_extraction_conduit', chuteGeo, matRubber)));
        chuteGeo.dispose();

        const hopperCrystals = [
            { dx: -0.09, dz: 0.08, r: 0.075, h: 0.28, rx: 0.18, rz: 0.22 },
            { dx: 0.10, dz: -0.06, r: 0.082, h: 0.32, rx: -0.22, rz: -0.18 },
            { dx: 0.02, dz: 0.06, r: 0.068, h: 0.26, rx: 0.12, rz: -0.14 },
            { dx: -0.06, dz: -0.10, r: 0.064, h: 0.24, rx: -0.16, rz: 0.24 }
        ];
        for (let k = 0; k < hopperCrystals.length; k++) {
            const hc = hopperCrystals[k];
            const hcg = makeCrystalGeo(hc.r * S, hc.h * S);
            const hShard = makeMesh(`drill_hopper_crystal_${k + 1}`, hcg, matCrystal);
            hShard.position.set(L.hopperX + hc.dx * S, L.deckY + 0.72 * S, L.hopperZ + hc.dz * S);
            hShard.rotation.set(hc.rx + (rand() - 0.5) * 0.08, k * 0.9, hc.rz);
            hopperGroup.add(hShard);
            hcg.dispose();
        }
    }

    // 6. Optional Structure Knob: Overhead Safety Cage, Strobe Beacons & Manual Valve Wheel
    if (hasSafetyCage) {
        const cageGroup = makeGroup('drill_safety_cage');
        animGroup.add(cageGroup);

        for (const sz of [-1, 1]) {
            const railGeo = makeTaperedTube([
                [-L.crownW * 0.44, L.crownY + L.crownH * 0.42, sz * 0.26 * S],
                [-L.crownW * 0.38, L.crownY + L.crownH * 0.5 + 0.28 * S, sz * 0.22 * S],
                [L.crownW * 0.38, L.crownY + L.crownH * 0.5 + 0.28 * S, sz * 0.22 * S],
                [L.crownW * 0.44, L.crownY + L.crownH * 0.42, sz * 0.26 * S]
            ], 0.032 * S, lodSeg(14, 10), 8);
            cageGroup.add(makeMesh(`drill_cage_arch_${sz > 0 ? 'f' : 'b'}`, railGeo, matIron));
            railGeo.dispose();
        }

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `drill_cage_crossbar_${sx > 0 ? 'l' : 'r'}`,
                [sx * L.crownW * 0.36, L.crownY + L.crownH * 0.5 + 0.27 * S, -0.22 * S],
                [sx * L.crownW * 0.36, L.crownY + L.crownH * 0.5 + 0.27 * S, 0.22 * S],
                0.028 * S,
                matIron,
                { embed: 0.015 * S, radialSeg: 8, parent: cageGroup }
            );
        }

        const beaconBaseGeo = makeLatheProfile([
            [0, 0],
            [0.072 * S, 0],
            [0.072 * S, 0.045 * S],
            [0.056 * S, 0.065 * S],
            [0, 0.065 * S]
        ], 10);
        const beaconDomeGeo = new THREE.SphereGeometry(0.062 * S, 10, 8);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const bx = sx * 0.56 * S;
            const by = L.crownY + L.crownH * 0.5 - 0.01 * S;
            const bBase = makeMesh(`drill_beacon_base_${tag}`, beaconBaseGeo, matIron);
            bBase.position.set(bx, by, 0.18 * S);
            const bDome = makeMesh(`drill_beacon_dome_${tag}`, beaconDomeGeo, matBeacon, false);
            bDome.position.set(bx, by + 0.075 * S, 0.18 * S);
            cageGroup.add(bBase, bDome);
        }
        beaconBaseGeo.dispose();
        beaconDomeGeo.dispose();

        const valvePivot = markNamedPart(mountPivotAtLocal(
            'valve_wheel_pivot',
            animGroup,
            [0.34 * S, L.crownY + L.crownH * 0.5 + 0.15 * S, -0.10 * S],
            { role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] } }
        ));
        const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, lodSeg(16, 12));
        valveRimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('drill_valve_rim', valveRimGeo, matBrassY));
        valveRimGeo.dispose();

        const valveSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('drill_valve_spoke_1', valveSpokeGeo, matIron);
        const sp2 = makeMesh('drill_valve_spoke_2', valveSpokeGeo, matIron);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        valveSpokeGeo.dispose();

        const valveStemGeo = makeLatheProfile([[0, -0.09 * S], [0.032 * S, -0.09 * S], [0.032 * S, 0.03 * S], [0, 0.03 * S]], 10);
        valvePivot.add(makeMesh('drill_valve_stem', valveStemGeo, matIron));
        valveStemGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.63 * S, L.portY, L.motorZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.63 * S, L.portY, L.motorZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_drill_tip', animGroup, [0, L.deckY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider(baseGroup, { name: 'col_drill_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(gantryGroup, { name: 'col_drill_gantry', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (hopperGroup) {
        addAutoCollider(hopperGroup, { name: 'col_drill_hopper', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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