// Asset: olympic_barbell_set | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'olympic_barbell_set',
    name: 'Olympic Barbell Set',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.10, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_equipment', 'barbell_rack', 'weight_loading'],
    sceneTags: ['barbell', 'fitness', 'weights', 'olympic', 'gym', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_chrome', options: ['stealth_chrome', 'rogue_crimson', 'commercial_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rackHeight: { type: 'number', group: 'proportion', default: 1.25, min: 1.05, max: 1.55, step: 0.10 },
        barbellWidth: { type: 'number', group: 'proportion', default: 2.20, min: 1.80, max: 2.40, step: 0.15 },
        plateLoadCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSpringCollars: { type: 'boolean', group: 'structure', default: true },
        rotationAngle: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 360.0, step: 45.0 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Championship Stealth Chrome', values: { colorway: 'stealth_chrome', accentColor: '', rackHeight: 1.25, barbellWidth: 2.20, plateLoadCount: 4, hasSpringCollars: true, rotationAngle: 0.0, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Setup', values: { colorway: 'rogue_crimson', accentColor: '', rackHeight: 1.05, barbellWidth: 1.80, plateLoadCount: 2, hasSpringCollars: true, rotationAngle: 0.0, scale: 0.90 } },
        grand_max: { label: 'Heavy Powerlifting Station', values: { colorway: 'commercial_gold', accentColor: '', rackHeight: 1.55, barbellWidth: 2.40, plateLoadCount: 6, hasSpringCollars: true, rotationAngle: 180.0, scale: 1.10 } },
        night_or_state: { label: 'Midnight Training Session', values: { colorway: 'stealth_chrome', accentColor: '#00E5FF', rackHeight: 1.25, barbellWidth: 2.20, plateLoadCount: 4, hasSpringCollars: false, rotationAngle: 90.0, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Crimson Set', values: { colorway: 'rogue_crimson', accentColor: '#FF3B6B', rackHeight: 1.35, barbellWidth: 2.05, plateLoadCount: 3, hasSpringCollars: true, rotationAngle: 45.0, scale: 1.0 } }
    },
    relatedAssets: ['gym_dumbbell_rack', 'power_cage_station', 'gym_kettlebell_set', 'adjustable_weight_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parameter Normalization
    const colorway = pick(options.colorway, ['stealth_chrome', 'rogue_crimson', 'commercial_gold'], 'stealth_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rackHeight = clamp(options.rackHeight, 1.05, 1.55, 1.25);
    const barbellWidth = clamp(options.barbellWidth, 1.80, 2.40, 2.20);
    const plateLoadCount = Math.round(clamp(options.plateLoadCount, 2, 6, 4));
    const hasSpringCollars = options.hasSpringCollars !== undefined ? Boolean(options.hasSpringCollars) : true;
    const rotationAngle = clamp(options.rotationAngle, 0.0, 360.0, 0.0);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, rackHeight, barbellWidth, plateLoadCount, hasSpringCollars, rotationAngle, scale: S });

    // 2. Palette Settings (60-30-10 Professional PBR Balance)
    const PALETTES = {
        stealth_chrome: { steel: '#2C3035', chrome: '#E5ECF4', frame: '#1E2125', accent: '#3E4249', red25: '#C93B4B', blue20: '#2F6FD6', yellow15: '#D4A24C', green10: '#3B8C5A' },
        rogue_crimson: { steel: '#1A1A1A', chrome: '#DFE5EC', frame: '#2E1A1D', accent: '#C93B4B', red25: '#9B1D28', blue20: '#2659B2', yellow15: '#B58532', green10: '#2C6D42' },
        commercial_gold: { steel: '#3A3F46', chrome: '#FDF1CD', frame: '#2C2E33', accent: '#D4A24C', red25: '#C93B4B', blue20: '#2F6FD6', yellow15: '#D4A24C', green10: '#3B8C5A' }
    };
    const pal = PALETTES[colorway];
    const accentHex = resolveHex(accentColor, pal.accent);

    // 3. Layout Setup
    const L = strictLayout({
        S,
        rBar: 0.014 * S,
        rSleeve: 0.025 * S,
        barW: barbellWidth * S,
        sleeveL: 0.42 * S,
        rackH: rackHeight * S,
        rackW: 1.10 * S,
        rackD: 0.80 * S,
        baseFrameThick: 0.06 * S,
        uprightThick: 0.07 * S,
        hookH: 0.09 * S
    });

    // 4. Materials Setup
    const matSteel = makeMat('mat_bar_steel', 'metal_hardware', { color: pal.steel, roughness: 0.32, metalness: 0.55, microKind: 'knurled_grip' });
    const matChrome = makeMat('mat_bar_chrome', 'metal_hardware', { color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94 });
    const matFrame = makeMat('mat_rack_frame', 'primary_surface', { color: pal.frame, roughness: 0.45, metalness: 0.35 });
    const matAccent = makeMat('mat_rack_accent', 'secondary_trim', { color: accentHex, roughness: 0.38, metalness: 0.40 });
    
    // Olympic Plate standard colorway materials
    const matPlateRed = makeMat('mat_plate_red', 'cloth_accent', { color: pal.red25, roughness: 0.84, metalness: 0.05, microKind: 'rubber' }); // 25kg
    const matPlateBlue = makeMat('mat_plate_blue', 'primary_surface', { color: pal.blue20, roughness: 0.84, metalness: 0.05, microKind: 'rubber' }); // 20kg
    const matPlateYellow = makeMat('mat_plate_yellow', 'secondary_trim', { color: pal.yellow15, roughness: 0.84, metalness: 0.05, microKind: 'rubber' }); // 15kg
    const matPlateGreen = makeMat('mat_plate_green', 'cloth_accent', { color: pal.green10, roughness: 0.84, metalness: 0.05, microKind: 'rubber' }); // 10kg
    const matPlateBlack = makeMat('mat_plate_black', 'primary_surface', { color: '#181A1D', roughness: 0.90, metalness: 0.02, microKind: 'rubber' }); // 5kg / Standard bumpers

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_chrome;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_bar_steel) matByName.mat_bar_steel.color.set(p.steel);
        if (matByName.mat_bar_chrome) matByName.mat_bar_chrome.color.set(p.chrome);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(acc);
        if (matByName.mat_plate_red) matByName.mat_plate_red.color.set(p.red25);
        if (matByName.mat_plate_blue) matByName.mat_plate_blue.color.set(p.blue20);
        if (matByName.mat_plate_yellow) matByName.mat_plate_yellow.color.set(p.yellow15);
        if (matByName.mat_plate_green) matByName.mat_plate_green.color.set(p.green10);
    });

    // 5. Heavy-Duty Rack System Base
    const baseL = makeMesh('rack_base_left', makeRoundedBox(L.baseFrameThick, L.baseFrameThick, L.rackD, 0.01 * S, 2, 2.0), matFrame);
    baseL.position.set(-L.rackW * 0.5, L.baseFrameThick * 0.5, 0);
    const baseR = makeMesh('rack_base_right', makeRoundedBox(L.baseFrameThick, L.baseFrameThick, L.rackD, 0.01 * S, 2, 2.0), matFrame);
    baseR.position.set(L.rackW * 0.5, L.baseFrameThick * 0.5, 0);
    const baseCross = makeMesh('rack_base_cross', makeRoundedBox(L.rackW - L.baseFrameThick, L.baseFrameThick, L.baseFrameThick, 0.01 * S, 2, 2.0), matFrame);
    baseCross.position.set(0, L.baseFrameThick * 0.5, -L.rackD * 0.42);

    // Bolted heavy corner gussets (Industrial touch)
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const gusset = makeMesh(`gusset_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.012 * S, 0.12 * S, 0.12 * S, 0.005 * S, 1, 2.0), matAccent);
            gusset.position.set(sx * (L.rackW * 0.5 - 0.015 * S), L.baseFrameThick + 0.04 * S, sz * (L.rackD * 0.38));
            gusset.rotation.y = sx * sz * 0.12;
            animGroup.add(gusset);
        }
    }
    animGroup.add(baseL, baseR, baseCross);

    // Upright Columns and J-Hooks
    const uprightH = L.rackH - L.hookH;
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'r' : 'l';
        const upright = makeMesh(`upright_column_${side}`, makeRoundedBox(L.uprightThick, uprightH, L.uprightThick, 0.01 * S, 2, 2.0), matFrame);
        upright.position.set(sx * L.rackW * 0.5, uprightH * 0.5 + L.baseFrameThick, 0);

        // Laser-cut vertical numbering details
        const strip = makeMesh(`upright_decor_${side}`, makeRoundedBox(L.uprightThick + 0.004 * S, uprightH * 0.85, 0.012 * S, 0.002 * S, 1, 2.0), matAccent);
        strip.position.set(sx * L.rackW * 0.5, uprightH * 0.5 + L.baseFrameThick, L.uprightThick * 0.51);
        
        // J-Hooks holding the barbell
        const hookOffset = makeMesh(`jhook_${side}`, makeRoundedBox(0.06 * S, L.hookH, 0.12 * S, 0.008 * S, 2, 2.2), matAccent);
        hookOffset.position.set(sx * L.rackW * 0.5, L.rackH, L.uprightThick * 0.5 + 0.03 * S);

        const hookBacking = makeMesh(`jhook_liner_${side}`, makeRoundedBox(0.05 * S, L.hookH * 0.5, 0.015 * S, 0.004 * S, 1, 2.0), matPlateBlack);
        hookBacking.position.set(sx * L.rackW * 0.5, L.rackH + 0.01 * S, L.uprightThick * 0.5 + 0.08 * S);

        animGroup.add(upright, strip, hookOffset, hookBacking);
    }

    // Triangular Stabilizing Braces at rear base
    for (const sx of [-1, 1]) {
        const brace = makeMesh(`base_rear_brace_${sx > 0 ? 'r' : 'l'}`, makeRoundedBox(0.03 * S, 0.28 * S, 0.28 * S, 0.005 * S, 1, 2.0), matFrame);
        brace.position.set(sx * L.rackW * 0.5, L.baseFrameThick + 0.12 * S, -L.rackD * 0.22);
        brace.rotation.x = -Math.PI / 4;
        animGroup.add(brace);
    }

    // 6. Barbell Assembly Setup (using hinge_mechanism for spin representation)
    const barPivot = markNamedPart(mountPivotAtLocal('barbell_shaft_pivot', animGroup, [0, L.rackH + L.hookH * 0.25, L.uprightThick * 0.5 + 0.035 * S], {
        role: 'rotary_shaft', kind: 'revolute_joint', axes: ['z'],
        limitsDeg: { z: [0, 360] }, defaultOpenRatio: rotationAngle / 360.0
    }));
    const barOff = makeOffsetGroup(barPivot, 'barbell_rotation_offset', { rot: [0, 0, (rotationAngle * Math.PI) / 180.0] });

    // Knurled Barbell Shaft
    const shaftW = L.barW - L.sleeveL * 2.0;
    const shaft = makeMesh('barbell_center_shaft', makeRoundedBox(shaftW, L.rBar * 2.0, L.rBar * 2.0, L.rBar * 0.2, 1, 2.5), matSteel);
    shaft.rotation.z = Math.PI * 0.5;
    barOff.add(shaft);

    // Inside Sleeves/Collars & Loading Sleeves
    const collarW = 0.032 * S;
    const sleeveGeo = makeLatheProfile([
        [0.025 * S, 0],
        [0.025 * S, L.sleeveL],
        [0, L.sleeveL]
    ], 14);

    const insideCollarGeo = makeLatheProfile([
        [0.036 * S, 0],
        [0.036 * S, collarW],
        [0, collarW]
    ], 14);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'r' : 'l';
        const insideCollarX = sx * (shaftW * 0.5 + collarW * 0.5);
        const insideCollar = makeMesh(`barbell_inner_collar_${side}`, insideCollarGeo, matChrome);
        insideCollar.position.set(insideCollarX, 0, 0);
        insideCollar.rotation.z = -sx * Math.PI * 0.5;

        const sleeveX = sx * (shaftW * 0.5 + collarW + L.sleeveL * 0.5);
        const sleeve = makeMesh(`barbell_sleeve_${side}`, sleeveGeo, matChrome);
        sleeve.position.set(sleeveX, 0, 0);
        sleeve.rotation.z = -sx * Math.PI * 0.5;

        barOff.add(insideCollar, sleeve);
    }
    sleeveGeo.dispose();
    insideCollarGeo.dispose();

    // 7. Dynamic Bumper Plates Loading Layout (Stacked sequentially on both sleeves)
    // Dynamic lists of plates depending on loaded plate count parameter.
    const standardPlates = [
        { thick: 0.052 * S, radius: 0.225 * S, mat: matPlateRed, label: '25KG' },
        { thick: 0.046 * S, radius: 0.225 * S, mat: matPlateBlue, label: '20KG' },
        { thick: 0.040 * S, radius: 0.200 * S, mat: matPlateYellow, label: '15KG' },
        { thick: 0.034 * S, radius: 0.180 * S, mat: matPlateGreen, label: '10KG' },
        { thick: 0.026 * S, radius: 0.130 * S, mat: matPlateBlack, label: '5KG' },
        { thick: 0.018 * S, radius: 0.095 * S, mat: matPlateBlack, label: '2.5KG' }
    ];

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'r' : 'l';
        let currentSleeveOffset = shaftW * 0.5 + collarW + 0.012 * S;

        for (let i = 0; i < plateLoadCount; i++) {
            const spec = standardPlates[Math.min(i, standardPlates.length - 1)];
            const plateThick = spec.thick;
            const plateRadius = spec.radius;
            
            // Generate standard cylindrical torus/plate shape
            const plateGeo = makeLatheProfile([
                [L.rSleeve + 0.002 * S, 0],
                [plateRadius, 0.004 * S],
                [plateRadius, plateThick - 0.004 * S],
                [L.rSleeve + 0.002 * S, plateThick],
                [0, plateThick]
            ], 16);

            const px = sx * (currentSleeveOffset + plateThick * 0.5);
            const plate = makeMesh(`bumper_plate_${side}_${i}`, plateGeo, spec.mat);
            plate.position.set(px, 0, 0);
            plate.rotation.z = -sx * Math.PI * 0.5;
            barOff.add(plate);

            // Stainless Steel Center Ring/Hub Insert
            const ringGeo = makeLatheProfile([
                [L.rSleeve + 0.001 * S, 0],
                [L.rSleeve + 0.009 * S, 0.001 * S],
                [L.rSleeve + 0.009 * S, plateThick - 0.001 * S],
                [L.rSleeve + 0.001 * S, plateThick],
                [0, plateThick]
            ], 16);
            const ring = makeMesh(`bumper_hub_ring_${side}_${i}`, ringGeo, matChrome);
            ring.position.set(px, 0, 0);
            ring.rotation.z = -sx * Math.PI * 0.5;
            barOff.add(ring);

            currentSleeveOffset += plateThick + 0.004 * S;
            plateGeo.dispose();
            ringGeo.dispose();
        }

        // Add Premium Quick-Release Spring Collars at outer limits if turned on
        if (hasSpringCollars) {
            const collarThick = 0.028 * S;
            const collarGeo = makeLatheProfile([
                [L.rSleeve + 0.001 * S, 0],
                [L.rSleeve + 0.015 * S, 0.003 * S],
                [L.rSleeve + 0.015 * S, collarThick - 0.003 * S],
                [L.rSleeve + 0.001 * S, collarThick],
                [0, collarThick]
            ], 12);
            
            const cx = sx * (currentSleeveOffset + collarThick * 0.5);
            const springCollar = makeMesh(`spring_collar_${side}`, collarGeo, matChrome);
            springCollar.position.set(cx, 0, 0);
            springCollar.rotation.z = -sx * Math.PI * 0.5;

            // Structural adjustment handles on collars
            const handle = makeMesh(`spring_collar_lever_${side}`, makeRoundedBox(0.008 * S, 0.05 * S, 0.012 * S, 0.002 * S, 1, 2.0), matPlateBlack);
            handle.position.set(cx, sx * (L.rSleeve + 0.02 * S), 0);
            handle.rotation.z = -sx * 0.25;

            barOff.add(springCollar, handle);
            collarGeo.dispose();
        }
    }

    // 8. Sockets & Rigid Autonomous Colliders
    addSocket('barbell_grip_center', barOff, [0, 0, 0], [0, 0, 0], { accepts: ['gym_chalk', 'accessory'] });
    addSocket('rack_storage_l', animGroup, [-L.rackW * 0.38, L.baseFrameThick, -L.rackD * 0.3], [0, 0, 0], { accepts: ['bumper_plate', 'prop_small'] });
    addSocket('rack_storage_r', animGroup, [L.rackW * 0.38, L.baseFrameThick, -L.rackD * 0.3], [0, 0, 0], { accepts: ['bumper_plate', 'prop_small'] });

    // Robust physics bounds matching layout specifications
    addAutoCollider(animGroup, { name: 'col_rack_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}