// Asset: ore_refinery_hopper | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Tapered armored hopper, X-axis rotary crusher drum & external cog drive, discharge chute gate, side console & gauges, optional grizzly grate & shutoff valve

export const meta = {
    id: 'ore_refinery_hopper',
    name: 'Ore Refinery Hopper',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'ore_processing'],
    sceneTags: ['hopper', 'refinery', 'ore', 'crusher', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'smelter_amber', options: ['smelter_amber', 'hazard_steel', 'oxide_iron', 'cobalt_foundry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crusherTeeth: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasSafetyGrate: { type: 'boolean', group: 'structure', default: true },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Smelter Amber Hopper',
            values: { colorway: 'smelter_amber', accentColor: '', crusherTeeth: 12, hasSafetyGrate: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Open-Mouth Unit',
            values: { colorway: 'hazard_steel', accentColor: '', crusherTeeth: 8, hasSafetyGrate: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Oxide Crusher',
            values: { colorway: 'oxide_iron', accentColor: '', crusherTeeth: 16, hasSafetyGrate: true, hasValveWheel: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Foundry',
            values: { colorway: 'smelter_amber', accentColor: '#FF9E2C', crusherTeeth: 12, hasSafetyGrate: true, hasValveWheel: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Cobalt Open-Rim Rig',
            values: { colorway: 'cobalt_foundry', accentColor: '#00E5FF', crusherTeeth: 14, hasSafetyGrate: false, hasValveWheel: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ore_conveyor_loader', 'slag_smelter_furnace', 'hydraulic_ore_crusher', 'foundry_ingot_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['smelter_amber', 'hazard_steel', 'oxide_iron', 'cobalt_foundry'], 'smelter_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crusherTeeth = clampInt(options.crusherTeeth, 8, 16, 12);
    const hasSafetyGrate = options.hasSafetyGrate !== undefined ? Boolean(options.hasSafetyGrate) : true;
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, crusherTeeth, hasSafetyGrate, hasValveWheel, nightMode, scale: S });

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
        smelter_amber: { body: '#C87D2B', frame: '#3A414A', gear: '#D4A24C', base: '#4A5058', ore: '#5A524C', glow: '#FF9E2C' },
        hazard_steel: { body: '#525B68', frame: '#2E333B', gear: '#B8C4D0', base: '#3D424A', ore: '#4E5660', glow: '#FF3B6B' },
        oxide_iron: { body: '#8C3F32', frame: '#343942', gear: '#C99848', base: '#444850', ore: '#5C4A42', glow: '#FF7A2F' },
        cobalt_foundry: { body: '#345B8C', frame: '#2C3440', gear: '#CBD6E2', base: '#3E4652', ore: '#4A5568', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.smelter_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.56 * S,
        baseH: 0.18 * S,
        baseD: 1.38 * S,
        legH: 0.56 * S,
        throatY: 0.72 * S,
        throatW: 0.86 * S,
        throatH: 0.30 * S,
        throatD: 0.78 * S,
        hopperH: 0.78 * S,
        flareRatio: 1.62,
        rimY: 1.63 * S,
        rimW: 1.44 * S,
        rimH: 0.28 * S,
        rimD: 1.30 * S,
        rimThick: 0.10 * S,
        crusherY: 1.69 * S,
        rDrum: 0.135 * S,
        rGear: 0.34 * S,
        rValve: 0.16 * S,
        rGauge: 0.105 * S,
        rFlange: 0.14 * S,
        axleY: 0.74 * S,
        driveX: 0.66 * S,
        consoleX: -0.60 * S
    });

    const matBody = makeMat('mat_hopper_body', 'primary_surface', {
        color: pal.body, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.68, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_hopper_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal', weathering: 'subtle'
    });
    const matGearX = makeMat('mat_hopper_gear_x', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matDrumX = makeMat('mat_hopper_drum_x', 'metal_hardware', {
        color: '#2B3038', roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x'
    });
    const matValveZ = makeMat('mat_hopper_valve_z', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_hopper_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matRubber = makeMat('mat_hopper_rubber', 'secondary_trim', {
        color: '#242830', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matOre = makeMat('mat_hopper_ore', 'stone_mineral', {
        color: pal.ore, roughness: 0.78, metalness: 0.18, microKind: 'stone'
    });
    const matGlow = makeMat('mat_hopper_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.smelter_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hopper_body) matByName.mat_hopper_body.color.set(p.body);
        if (matByName.mat_hopper_frame) matByName.mat_hopper_frame.color.set(p.frame);
        if (matByName.mat_hopper_gear_x) matByName.mat_hopper_gear_x.color.set(p.gear);
        if (matByName.mat_hopper_valve_z) matByName.mat_hopper_valve_z.color.set(p.gear);
        if (matByName.mat_hopper_base) matByName.mat_hopper_base.color.set(p.base);
        if (matByName.mat_hopper_ore) matByName.mat_hopper_ore.color.set(p.ore);
        if (matByName.mat_hopper_glow) {
            matByName.mat_hopper_glow.color.set(g);
            setDayEmissive(matByName.mat_hopper_glow, g, 0.30);
            setNightEmissive(matByName.mat_hopper_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('hopper_base_group');
    animGroup.add(baseGroup);

    const baseSlab = markNamedPart(makeMesh('hopper_concrete_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.4), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(baseSlab);

    const padGeo = makeRoundedBox(0.28 * S, 0.045 * S, 0.28 * S, 0.012 * S, 1, 2.4);
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.legH, 0.16 * S, 0.02 * S, 2, 2.4));
    const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.01 * S, 1, 2.5);

    const legX = 0.42 * S;
    const legZ = 0.36 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`hopper_damper_pad_${tag}`, padGeo, matRubber);
            pad.position.set(sx * legX, L.baseH + 0.018 * S, sz * legZ);
            baseGroup.add(pad);

            const leg = makeMesh(`hopper_support_leg_${tag}`, legGeo, matFrame);
            leg.position.set(sx * legX, L.baseH + L.legH * 0.5 - 0.02 * S, sz * legZ);
            baseGroup.add(leg);

            const bolt = makeMesh(`hopper_anchor_bolt_${tag}`, boltGeo, matGearX);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.016 * S, sz * (L.baseD * 0.42));
            baseGroup.add(bolt);
        }
    }
    padGeo.dispose();
    legGeo.dispose();
    boltGeo.dispose();

    makeStrutBetween('hopper_brace_rear_a', [-legX, L.baseH + 0.08 * S, -legZ], [legX, L.baseH + L.legH - 0.08 * S, -legZ], 0.036 * S, matFrame, { embed: 0.02 * S, parent: baseGroup });
    makeStrutBetween('hopper_brace_rear_b', [legX, L.baseH + 0.08 * S, -legZ], [-legX, L.baseH + L.legH - 0.08 * S, -legZ], 0.036 * S, matFrame, { embed: 0.02 * S, parent: baseGroup });
    for (const sx of [-1, 1]) {
        makeStrutBetween(`hopper_brace_side_${sx > 0 ? 'l' : 'r'}`, [sx * legX, L.baseH + 0.08 * S, -legZ], [sx * legX, L.baseH + L.legH - 0.08 * S, legZ], 0.036 * S, matFrame, { embed: 0.02 * S, parent: baseGroup });
    }

    const hopperGroup = makeGroup('hopper_body_group');
    animGroup.add(hopperGroup);

    const throatBox = markNamedPart(makeMesh('hopper_throat_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.throatW, L.throatH, L.throatD, 0.035 * S, 2, 2.4)), matFrame));
    throatBox.position.set(0, L.throatY, 0);
    hopperGroup.add(throatBox);

    const funnelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.throatW * 0.98, L.hopperH, L.throatD * 0.98, 0.045 * S, {
        segments: 2, smoothness: 2.35, taper: L.flareRatio, taperAnchor: 'bottom'
    }));
    const funnelBody = markNamedPart(makeMesh('hopper_main_funnel', funnelGeo, matBody));
    funnelBody.position.set(0, L.throatY + L.throatH * 0.5 + L.hopperH * 0.5 - 0.02 * S, 0);
    hopperGroup.add(funnelBody);
    funnelGeo.dispose();

    const ribGeo = makeRoundedBox(0.065 * S, L.hopperH * 0.92, 0.08 * S, 0.015 * S, 1, 2.4);
    const ribTiltX = Math.atan2((L.throatD * (L.flareRatio - 1)) * 0.5, L.hopperH);
    const ribTiltZ = Math.atan2((L.throatW * (L.flareRatio - 1)) * 0.5, L.hopperH);
    const midFunnelY = L.throatY + L.throatH * 0.5 + L.hopperH * 0.48;
    const midFunnelHalfZ = (L.throatD * (1 + L.flareRatio) * 0.25) + 0.015 * S;
    const midFunnelHalfX = (L.throatW * (1 + L.flareRatio) * 0.25) + 0.015 * S;

    for (const sz of [-1, 1]) {
        for (const ox of [-0.26 * S, 0.26 * S]) {
            const rib = makeMesh(`hopper_rib_fb_${sz > 0 ? 'f' : 'b'}_${ox > 0 ? 'l' : 'r'}`, ribGeo, matFrame);
            rib.position.set(ox, midFunnelY, sz * midFunnelHalfZ);
            rib.rotation.x = sz * ribTiltX;
            hopperGroup.add(rib);
        }
    }
    for (const sx of [-1, 1]) {
        for (const oz of [-0.22 * S, 0.22 * S]) {
            const rib = makeMesh(`hopper_rib_lr_${sx > 0 ? 'l' : 'r'}_${oz > 0 ? 'f' : 'b'}`, ribGeo, matFrame);
            rib.position.set(sx * midFunnelHalfX, midFunnelY, oz);
            rib.rotation.y = Math.PI * 0.5;
            rib.rotation.z = -sx * ribTiltZ;
            hopperGroup.add(rib);
        }
    }
    ribGeo.dispose();

    const rimCenterY = L.rimY + L.rimH * 0.5 - 0.03 * S;
    const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimW, L.rimH, L.rimThick, 0.022 * S, 2, 2.4));
    const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimThick, L.rimH, L.rimD - 2 * L.rimThick, 0.022 * S, 2, 2.4));
    for (const sz of [-1, 1]) {
        const wall = makeMesh(`hopper_rim_wall_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matFrame);
        wall.position.set(0, rimCenterY, sz * (L.rimD * 0.5 - L.rimThick * 0.5));
        hopperGroup.add(wall);
    }
    for (const sx of [-1, 1]) {
        const wall = makeMesh(`hopper_rim_wall_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matFrame);
        wall.position.set(sx * (L.rimW * 0.5 - L.rimThick * 0.5), rimCenterY, 0);
        hopperGroup.add(wall);
    }
    rimFBGeo.dispose();
    rimLRGeo.dispose();

    const bedPlate = makeMesh('hopper_crusher_bed', makeRoundedBox(L.rimW - 2.15 * L.rimThick, 0.04 * S, L.rimD - 2.15 * L.rimThick, 0.01 * S, 1, 2.4), matRubber);
    bedPlate.position.set(0, L.rimY + 0.015 * S, 0);
    hopperGroup.add(bedPlate);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crusherY, 0], {
        role: 'crusher_drum', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 22, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const drumLen = L.rimW - 2 * L.rimThick - 0.06 * S;
    const drumGeo = makeLatheProfile([
        [0, -drumLen * 0.5], [L.rDrum, -drumLen * 0.5], [L.rDrum, drumLen * 0.5], [0, drumLen * 0.5]
    ], 14);
    drumGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('hopper_crusher_drum', drumGeo, matDrumX)));
    drumGeo.dispose();

    const axleLen = L.rimW - L.rimThick;
    const axleGeo = makeLatheProfile([[0, -axleLen * 0.5], [0.048 * S, -axleLen * 0.5], [0.048 * S, axleLen * 0.5], [0, axleLen * 0.5]], 10);
    axleGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('hopper_crusher_axle', axleGeo, matGearX));
    axleGeo.dispose();

    const toothGeo = makeRoundedBox(0.08 * S, 0.065 * S, 0.045 * S, 0.012 * S, 1, 2.4);
    const toothRings = 5;
    for (let r = 0; r < toothRings; r++) {
        const tx = -drumLen * 0.38 + (r / (toothRings - 1)) * (drumLen * 0.76);
        const phase = (r % 2) * (Math.PI / 4);
        for (let k = 0; k < 4; k++) {
            const ang = phase + (k * Math.PI * 0.5);
            const tooth = makeMesh(`hopper_crusher_tooth_${r}_${k}`, toothGeo, matGearX);
            tooth.position.set(tx, Math.cos(ang) * (L.rDrum + 0.018 * S), Math.sin(ang) * (L.rDrum + 0.018 * S));
            tooth.rotation.x = ang;
            rotorPivot.add(tooth);
        }
    }
    toothGeo.dispose();

    const orePositions = [
        [-0.38, 1.71, -0.34, 0.13, false],
        [0.02, 1.73, -0.36, 0.15, true],
        [0.36, 1.70, -0.32, 0.12, false],
        [-0.42, 1.69, 0.33, 0.12, true],
        [0.38, 1.71, 0.34, 0.13, false],
        [-0.14, 1.72, 0.35, 0.11, false],
        [0.18, 1.74, -0.30, 0.11, true]
    ];
    for (let i = 0; i < orePositions.length; i++) {
        const [ox, oy, oz, rad, isRich] = orePositions[i];
        const rawBlob = makeSmoothBlob(rad * S, { wSeg: 7, hSeg: 5, amp: 0.24, freq: 2.3, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0, seed: 41 + i * 17 });
        const chunkGeo = bakeConvexEdgeHighlight(makeFaceted(rawBlob));
        const chunk = makeMesh(`hopper_ore_chunk_${i + 1}`, chunkGeo, matOre);
        chunk.position.set(ox * S, oy * S, oz * S);
        chunk.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
        hopperGroup.add(chunk);
        chunkGeo.dispose();
        if (isRich) {
            const veinGeo = makeFaceted(makeSmoothBlob(rad * 0.42 * S, { wSeg: 6, hSeg: 4, amp: 0.2, freq: 2.5, scaleX: 1.2, scaleY: 0.9, scaleZ: 0.8, seed: 99 + i * 11 }));
            const vein = makeMesh(`hopper_ore_vein_${i + 1}`, veinGeo, matGlow, false);
            vein.position.set(ox * S, (oy + rad * 0.52) * S, oz * S);
            hopperGroup.add(vein);
            veinGeo.dispose();
        }
    }

    if (hasSafetyGrate) {
        const grateY = L.rimY + L.rimH - 0.01 * S;
        const barGeo = makeRoundedBox(0.036 * S, 0.044 * S, L.rimD - 0.06 * S, 0.008 * S, 1, 2.5);
        for (let g = -2; g <= 2; g++) {
            const bar = makeMesh(`hopper_grate_bar_${g + 3}`, barGeo, matFrame);
            bar.position.set(g * 0.24 * S, grateY, 0);
            hopperGroup.add(bar);
        }
        barGeo.dispose();
        const crossGeo = makeRoundedBox(L.rimW - 0.08 * S, 0.032 * S, 0.038 * S, 0.008 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const cross = makeMesh(`hopper_grate_cross_${sz > 0 ? 'f' : 'b'}`, crossGeo, matGearX);
            cross.position.set(0, grateY + 0.022 * S, sz * 0.34 * S);
            hopperGroup.add(cross);
        }
        crossGeo.dispose();
    }

    const chuteFloor = markNamedPart(makeMesh('hopper_discharge_chute', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.055 * S, 0.58 * S, 0.015 * S, 2, 2.4)), matFrame));
    chuteFloor.position.set(0, 0.46 * S, 0.32 * S);
    chuteFloor.rotation.x = 0.42;
    hopperGroup.add(chuteFloor);

    const cheekGeo = makeRoundedBox(0.045 * S, 0.16 * S, 0.56 * S, 0.012 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`hopper_chute_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBody);
        cheek.position.set(sx * 0.23 * S, 0.52 * S, 0.33 * S);
        cheek.rotation.x = 0.42;
        hopperGroup.add(cheek);
    }
    cheekGeo.dispose();

    const gatePivot = markNamedPart(mountPivotAtLocal('chute_gate_pivot', animGroup, [0, 0.55 * S, 0.52 * S], {
        role: 'chute_gate', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 15] }
    }));
    const gatePlate = makeMesh('hopper_chute_gate', bakeConvexEdgeHighlight(makeRoundedBox(0.41 * S, 0.16 * S, 0.04 * S, 0.01 * S, 1, 2.4)), matGearX);
    gatePlate.position.set(0, -0.07 * S, 0);
    gatePivot.add(gatePlate);

    const driveGroup = makeGroup('hopper_drive_group');
    animGroup.add(driveGroup);

    const gearbox = markNamedPart(makeMesh('hopper_drive_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.42 * S, 0.44 * S, 0.03 * S, 2, 2.4)), matFrame));
    gearbox.position.set(0.49 * S, L.axleY, 0);
    driveGroup.add(gearbox);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.driveX, L.axleY, 0], {
        role: 'drive_gear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(crusherTeeth, L.rGear, L.rGear * 0.78, 0.46), 0.095 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('hopper_drive_cog', cogGeo, matGearX)));
    cogGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.10 * S], [0.11 * S, -0.10 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]], 12);
    hubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('hopper_drive_hub', hubGeo, matDrumX));
    hubGeo.dispose();

    const consoleGroup = makeGroup('hopper_console_group');
    animGroup.add(consoleGroup);

    makeStrutBetween('hopper_console_arm_a', [-0.40 * S, 0.80 * S, 0.14 * S], [L.consoleX, 0.90 * S, 0.14 * S], 0.042 * S, matFrame, { embed: 0.025 * S, parent: consoleGroup });
    makeStrutBetween('hopper_console_arm_b', [-0.40 * S, 0.68 * S, 0.14 * S], [L.consoleX, 0.84 * S, 0.14 * S], 0.034 * S, matFrame, { embed: 0.025 * S, parent: consoleGroup });

    const consoleBox = markNamedPart(makeMesh('hopper_control_console', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.42 * S, 0.34 * S, 0.03 * S, 2, 2.4)), matFrame));
    consoleBox.position.set(L.consoleX, 0.96 * S, 0.14 * S);
    consoleGroup.add(consoleBox);

    const dialGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.14, 0], [L.rGauge * 1.14, 0.045 * S], [L.rGauge * 1.02, 0.055 * S], [0, 0.055 * S]], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('hopper_pressure_dial', dialGeo, matGearX);
    dialHousing.position.set(L.consoleX, 1.04 * S, 0.305 * S);
    consoleGroup.add(dialHousing);
    dialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_hopper_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -0.5, 0.6);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('hopper_gauge_face', dialHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: consoleGroup
    });

    const stackGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.14 * S], [0.072 * S, 0.18 * S],
        [0.072 * S, 1.18 * S], [0.105 * S, 1.22 * S], [0.105 * S, 1.32 * S], [0, 1.32 * S]
    ], 14);
    const exhaustStack = markNamedPart(makeMesh('hopper_exhaust_stack', stackGeo, matFrame));
    exhaustStack.position.set(-0.62 * S, 0.72 * S, -0.26 * S);
    consoleGroup.add(exhaustStack);
    stackGeo.dispose();

    makeStrutBetween('hopper_stack_bracket', [-0.42 * S, 1.56 * S, -0.26 * S], [-0.62 * S, 1.56 * S, -0.26 * S], 0.032 * S, matFrame, { embed: 0.02 * S, parent: consoleGroup });

    const beaconBase = makeMesh('hopper_beacon_base', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.04 * S], [0.052 * S, 0.06 * S], [0, 0.06 * S]], 10), matFrame);
    beaconBase.position.set(-0.62 * S, 2.03 * S, -0.26 * S);
    const beaconDome = makeMesh('hopper_status_beacon', new THREE.SphereGeometry(0.062 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.62 * S, 2.11 * S, -0.26 * S);
    consoleGroup.add(beaconBase, beaconDome);

    const rearHatch = markNamedPart(makeMesh('hopper_rear_hatch', makeRecessedPanel(0.56 * S, 0.24 * S, 0.06 * S, 0.055 * S, 0.028 * S, 0.01 * S, { face: '-z' }), matFrame));
    rearHatch.position.set(0, L.throatY, -L.throatD * 0.5 - 0.025 * S);
    hopperGroup.add(rearHatch);

    const tankGeo = makeLatheProfile([[0, -0.22 * S], [0.11 * S, -0.22 * S], [0.125 * S, -0.17 * S], [0.125 * S, 0.17 * S], [0.11 * S, 0.22 * S], [0, 0.22 * S]], 12);
    const hydroTank = makeMesh('hopper_hydraulic_tank', tankGeo, matBody);
    hydroTank.position.set(0.24 * S, 1.08 * S, -0.50 * S);
    hopperGroup.add(hydroTank);
    tankGeo.dispose();

    const cableGeo = makeTaperedTube([
        [-0.58 * S, 0.80 * S, 0.02 * S],
        [-0.58 * S, 0.72 * S, -0.28 * S],
        [-0.20 * S, 0.70 * S, -0.44 * S],
        [0.24 * S, 0.90 * S, -0.50 * S]
    ], 0.028 * S, 16, 8);
    const cableMesh = makeMesh('hopper_rear_conduit', cableGeo, matRubber);
    hopperGroup.add(cableMesh);
    cableGeo.dispose();

    const matStencil = makeCanvasDecal('mat_hopper_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 24, h);
            ctx2d.lineTo(x + 24 + h * 0.5, 0);
            ctx2d.lineTo(x + h * 0.5, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.12, h * 0.22, w * 0.76, h * 0.56);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORE-04', w * 0.5, h * 0.52, w * 0.70);
    }, { width: 512, height: 192, transparent: false });
    mountSurfaceDecal('hopper_front_stencil', throatBox, matStencil, [0.56 * S, 0.20 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.005 * S, parent: hopperGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.045 * S], [L.rFlange * 0.74, 0.045 * S],
        [L.rFlange * 0.74, 0.19 * S], [L.rFlange * 0.92, 0.19 * S], [L.rFlange * 0.92, 0.23 * S], [0, 0.23 * S]
    ], 14);
    const portL = makeMesh('hopper_pipe_flange_l', flangeGeo, matFrame);
    portL.rotation.z = Math.PI * 0.5;
    portL.position.set(-0.42 * S, L.axleY, -0.22 * S);
    const portR = makeMesh('hopper_pipe_flange_r', flangeGeo, matFrame);
    portR.rotation.z = -Math.PI * 0.5;
    portR.position.set(0.56 * S, 0.56 * S, -0.22 * S);
    animGroup.add(portL, portR);
    flangeGeo.dispose();

    if (hasValveWheel) {
        const valveBody = makeMesh('hopper_valve_manifold', makeRoundedBox(0.16 * S, 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.4), matFrame);
        valveBody.position.set(-0.56 * S, 0.56 * S, 0.22 * S);
        consoleGroup.add(valveBody);
        makeStrutBetween('hopper_valve_pipe', [-0.40 * S, 0.62 * S, 0.22 * S], [-0.56 * S, 0.56 * S, 0.22 * S], 0.045 * S, matFrame, { embed: 0.02 * S, parent: consoleGroup });

        const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [-0.56 * S, 0.56 * S, 0.36 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 16);
        valvePivot.add(makeMesh('hopper_valve_rim', vRimGeo, matValveZ));
        vRimGeo.dispose();
        const vSpokeGeo = makeRoundedBox(L.rValve * 1.9, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5);
        const sp1 = makeMesh('hopper_valve_spoke_1', vSpokeGeo, matFrame);
        const sp2 = makeMesh('hopper_valve_spoke_2', vSpokeGeo, matFrame);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        vSpokeGeo.dispose();
    }

    addSocket('port_a', animGroup, [-0.65 * S, L.axleY, -0.22 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.79 * S, 0.56 * S, -0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_exhaust', animGroup, [-0.62 * S, 2.18 * S, -0.26 * S], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_hopper_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(hopperGroup, { name: 'col_hopper_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([driveGroup, consoleGroup], { name: 'col_hopper_side_rig', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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