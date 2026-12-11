// Asset: flatbed_farm_wagon | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Flatbed agricultural farm wagon with steerable spoked wheels, hinged tailgate, A-frame tow hitch, removable stake racks & harvest cargo.

export const meta = {
    id: 'flatbed_farm_wagon',
    name: 'Flatbed Farm Wagon',
    pack: 'vehicle_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16A_wheeled_aircraft',
    rigClass: 'wheeled_vehicle',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['driveable_vehicle', 'cargo_transport', 'openable_tailgate'],
    sceneTags: ['vehicle', 'wagon', 'farm', 'flatbed', 'agricultural', 'wooden'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heritage_oak', options: ['heritage_oak', 'barn_crimson', 'meadow_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.0, step: 0.2 },
        rackStyle: { type: 'select', group: 'structure', default: 'loaded_harvest', options: ['open_flatbed', 'stake_racks', 'loaded_harvest'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harvest Wagon', values: { colorway: 'heritage_oak', accentColor: '', bedLength: 3.4, rackStyle: 'loaded_harvest', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Flatbed', values: { colorway: 'barn_crimson', accentColor: '', bedLength: 2.8, rackStyle: 'open_flatbed', openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Grand Stake Wagon', values: { colorway: 'meadow_sage', accentColor: '', bedLength: 4.0, rackStyle: 'stake_racks', openAmount: 0.8, nightMode: false, scale: 1.1 } },
        night_or_state: { label: 'Lantern Night Run', values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', bedLength: 3.4, rackStyle: 'stake_racks', openAmount: 0.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Drop-Gate', values: { colorway: 'barn_crimson', accentColor: '#FFE082', bedLength: 3.6, rackStyle: 'loaded_harvest', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_farm_tractor', 'wooden_hay_barn', 'orchard_harvest_crates', 'rural_dirt_road'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heritage_oak', 'barn_crimson', 'meadow_sage'], 'heritage_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 2.8, 4.0, 3.4);
    const rackStyle = pick(options.rackStyle, ['open_flatbed', 'stake_racks', 'loaded_harvest'], 'loaded_harvest');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, rackStyle, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        heritage_oak: { wood: '#9C6B3F', woodDark: '#6B4423', paint: '#3B6E4C', rim: '#C8A252', leather: '#5A3A22', light: '#FF9E2C' },
        barn_crimson: { wood: '#A47144', woodDark: '#6A4222', paint: '#B5383E', rim: '#DFC58B', leather: '#4D311E', light: '#FFB347' },
        meadow_sage: { wood: '#946841', woodDark: '#623F22', paint: '#527B68', rim: '#D4A24C', leather: '#5C3B24', light: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.heritage_oak;
    const lightHex = resolveHex(accentColor, pal.light);
    const hasRacks = rackStyle !== 'open_flatbed';
    const hasCargo = rackStyle === 'loaded_harvest';

    const L = strictLayout({
        S,
        bedLen: bedLength * S,
        bedW: 1.88 * S,
        rWheel: 0.42 * S,
        tireW: 0.24 * S,
        axleY: 0.42 * S,
        trackHalfW: 0.78 * S,
        frontAxleZ: bedLength * 0.33 * S,
        rearAxleZ: -bedLength * 0.33 * S,
        stringerHalfX: 0.46 * S,
        deckBotY: 0.92 * S,
        deckTopY: 1.05 * S,
        rackH: 0.62 * S,
        tailgateH: 0.54 * S,
        hitchLen: 1.18 * S,
        benchZ: (bedLength * 0.5 - 0.36) * S,
        benchY: 1.05 * S + 0.34 * S
    });

    const matWood = makeMat('mat_wagon_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matWoodDark = makeMat('mat_wagon_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset });
    const matPaint = makeMat('mat_wagon_paint', 'primary_surface', { color: pal.paint, roughness: 0.46, metalness: 0.06, hdrClearcoat: 0.32, microKind: 'wood' });
    const matIron = makeMat('mat_wagon_iron', 'metal_hardware', { color: '#373E47', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal' });
    const matBrass = makeMat('mat_wagon_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTire = makeMat('mat_wagon_tire', 'secondary_trim', { color: '#22262D', roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_x' });
    const matRim = makeMat('mat_wagon_rim', 'metal_hardware', { color: pal.rim, roughness: 0.30, metalness: 0.46, hdrMetalness: 0.82, aoAxis: 'radial_x' });
    const matHub = makeMat('mat_wagon_hub', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
    const matLeather = makeMat('mat_wagon_leather', 'cloth_accent', { color: pal.leather, roughness: 0.72, metalness: 0.02, microKind: 'leather' });
    const matHay = makeMat('mat_wagon_hay', 'secondary_trim', { color: '#D8AE56', roughness: 0.90, metalness: 0.0, microKind: 'woven_basket' });
    const matBurlap = makeMat('mat_wagon_burlap', 'cloth_accent', { color: '#B89B72', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matApple = makeMat('mat_wagon_apple', 'organic_skin', { color: '#C93B4B', roughness: 0.16, metalness: 0.04 });
    const matGlass = makeMat('mat_wagon_glass', 'glass_clear', { color: '#EAF4FA', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false });
    const matLanternGlow = makeMat('mat_wagon_lantern', 'emissive_core', {
        color: lightHex, roughness: 0.14, metalness: 0.05,
        emissive: lightHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: lightHex, dayEmissiveIntensity: 0.28, nightEmissive: lightHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matTailLight = makeMat('mat_wagon_taillight', 'emissive_core', {
        color: '#FF3B30', roughness: 0.14, metalness: 0.05,
        emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.22, nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.45, nightUseAccent: false
    });

    const decalFrontCrest = makeCanvasDecal('decal_wagon_front_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2118';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(18, 20, w - 36, h - 40, 26);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#F5E6C8';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VALLEY FARM', w * 0.5, h * 0.39, w - 90);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('EST. 1924  •  WAGON 04', w * 0.5, h * 0.69, w - 90);
    }, { width: 512, height: 256, roughness: 0.62 });

    const decalTailgate = makeCanvasDecal('decal_wagon_tailgate', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF3D6';
        ctx.lineWidth = 8;
        ctx.strokeRect(20, 24, w - 40, h - 48);
        ctx.fillStyle = '#FFF3D6';
        ctx.font = 'bold 62px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HARVEST CO.', w * 0.5, h * 0.42, w - 80);
        ctx.fillStyle = '#E6B85C';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('LOAD MAX 1200 KG', w * 0.5, h * 0.72, w - 80);
    }, { width: 512, height: 256, roughness: 0.68 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
        const lx = rHex(applied.accentColor, p.light);
        if (matByName.mat_wagon_wood) matByName.mat_wagon_wood.color.set(p.wood);
        if (matByName.mat_wagon_wood_dark) matByName.mat_wagon_wood_dark.color.set(p.woodDark);
        if (matByName.mat_wagon_paint) matByName.mat_wagon_paint.color.set(p.paint);
        if (matByName.mat_wagon_rim) matByName.mat_wagon_rim.color.set(p.rim);
        if (matByName.mat_wagon_leather) matByName.mat_wagon_leather.color.set(p.leather);
        if (matByName.mat_wagon_lantern) {
            matByName.mat_wagon_lantern.color.set(lx);
            setDayEmissive(matByName.mat_wagon_lantern, lx, 0.28);
            setNightEmissive(matByName.mat_wagon_lantern, lx, 1.65);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'vehicle_chassis', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-5, 5], z: [-5, 5] }
    }));

    // 1. Undercarriage: axles, reach pole, diagonal braces & leaf springs
    const reachPole = makeStrutBetween('reach_pole_center', [0, L.axleY + 0.06 * S, L.rearAxleZ], [0, L.axleY + 0.06 * S, L.frontAxleZ], 0.044 * S, matIron, { embed: 0.03 * S, parent: chassisPivot });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`reach_brace_f_${tag}`, [0, L.axleY + 0.06 * S, 0], [sgn * L.stringerHalfX, L.axleY + 0.04 * S, L.frontAxleZ], 0.024 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`reach_brace_r_${tag}`, [0, L.axleY + 0.06 * S, 0], [sgn * L.stringerHalfX, L.axleY + 0.04 * S, L.rearAxleZ], 0.024 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    }

    const springGeo = makeRoundedBox(0.075 * S, 0.065 * S, 0.68 * S, 0.012 * S, 2, 2.5);
    const bolsterGeo = makeRoundedBox(L.stringerHalfX * 2.15, 0.09 * S, 0.13 * S, 0.016 * S, 2, 2.4);
    for (const [aTag, zPos] of [['f', L.frontAxleZ], ['r', L.rearAxleZ]]) {
        makeStrutBetween(`axle_beam_${aTag}`, [-L.trackHalfW, L.axleY, zPos], [L.trackHalfW, L.axleY, zPos], 0.048 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        const bolster = makeMesh(`axle_bolster_${aTag}`, bolsterGeo, matPaint);
        bolster.position.set(0, L.axleY + 0.095 * S, zPos);
        chassisPivot.add(bolster);
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const spring = makeMesh(`leaf_spring_${aTag}${sideTag}`, springGeo, matIron);
            spring.position.set(sgn * L.stringerHalfX, L.axleY + 0.19 * S, zPos);
            chassisPivot.add(spring);
            for (const endSgn of [-1, 1]) {
                makeStrutBetween(
                    `spring_shackle_${aTag}${sideTag}_${endSgn > 0 ? 'f' : 'r'}`,
                    [sgn * L.stringerHalfX, L.axleY + 0.21 * S, zPos + endSgn * 0.30 * S],
                    [sgn * L.stringerHalfX, L.deckBotY + 0.03 * S, zPos + endSgn * 0.32 * S],
                    0.022 * S, matIron, { embed: 0.02 * S, parent: chassisPivot }
                );
            }
        }
    }
    springGeo.dispose();
    bolsterGeo.dispose();

    // 2. Flatbed Chassis Frame, Cross-Bearers & Planked Wooden Deck
    const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.bedLen - 0.10 * S, 0.016 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const beam = makeMesh(`deck_stringer_${sgn > 0 ? 'l' : 'r'}`, stringerGeo, matPaint);
        beam.position.set(sgn * L.stringerHalfX, L.deckBotY + 0.015 * S, 0);
        chassisPivot.add(beam);
    }
    stringerGeo.dispose();

    const crossCount = 6;
    const crossGeo = makeRoundedBox(L.bedW - 0.08 * S, 0.075 * S, 0.09 * S, 0.012 * S, 2, 2.4);
    for (let i = 0; i < crossCount; i++) {
        const t = i / (crossCount - 1);
        const zCross = -L.bedLen * 0.45 + t * L.bedLen * 0.90;
        const cb = makeMesh(`deck_crossbeam_${i}`, crossGeo, matWoodDark);
        cb.position.set(0, L.deckBotY + 0.055 * S, zCross);
        chassisPivot.add(cb);
    }
    crossGeo.dispose();

    const plankCount = 9;
    const plankW = (L.bedW - 0.14 * S) / plankCount - 0.008 * S;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, 0.056 * S, L.bedLen - 0.08 * S, 0.009 * S, 2, 2.3));
    for (let i = 0; i < plankCount; i++) {
        const px = -((plankCount - 1) * 0.5 - i) * (plankW + 0.008 * S);
        const plank = makeMesh(`deck_plank_${i}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
        plank.position.set(px, L.deckTopY - 0.028 * S + (rand() - 0.5) * 0.003 * S, 0);
        plank.rotation.z = (rand() - 0.5) * 0.012;
        chassisPivot.add(plank);
    }
    plankGeo.dispose();

    // Perimeter rub-rails & iron stake pockets
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, L.bedLen + 0.02 * S, 0.012 * S, 2, 2.5));
    const endRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW + 0.02 * S, 0.115 * S, 0.068 * S, 0.012 * S, 2, 2.5));
    const pocketGeo = makeRoundedBox(0.056 * S, 0.11 * S, 0.09 * S, 0.008 * S, 1, 2.4);
    const pocketCount = 4;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(`bed_rubrail_${tag}`, sideRailGeo, matPaint));
        rail.position.set(sgn * (L.bedW * 0.5 - 0.034 * S), L.deckTopY - 0.032 * S, 0);
        chassisPivot.add(rail);
        for (let i = 0; i < pocketCount; i++) {
            const zP = -L.bedLen * 0.39 + (i / (pocketCount - 1)) * (L.bedLen * 0.78);
            const pocket = makeMesh(`stake_pocket_${tag}_${i}`, pocketGeo, matIron);
            pocket.position.set(sgn * (L.bedW * 0.5 + 0.016 * S), L.deckTopY - 0.036 * S, zP);
            chassisPivot.add(pocket);
        }
    }
    const frontRail = makeMesh('bed_endrail_f', endRailGeo, matPaint);
    frontRail.position.set(0, L.deckTopY - 0.032 * S, L.bedLen * 0.5 - 0.034 * S);
    const rearRail = makeMesh('bed_endrail_r', endRailGeo, matPaint);
    rearRail.position.set(0, L.deckTopY - 0.032 * S, -L.bedLen * 0.5 + 0.034 * S);
    chassisPivot.add(frontRail, rearRail);
    sideRailGeo.dispose();
    endRailGeo.dispose();
    pocketGeo.dispose();

    // 3. Front Driver Bench, Kickboard & Painted Farm Crest
    const kickboard = markNamedPart(makeMesh('front_kickboard', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.86, 0.44 * S, 0.062 * S, 0.012 * S, 2, 2.4)), matPaint));
    kickboard.position.set(0, L.deckTopY + 0.21 * S, L.bedLen * 0.5 - 0.06 * S);
    chassisPivot.add(kickboard);
    mountSurfaceDecal('decal_front_crest', kickboard, decalFrontCrest, [0.76 * S, 0.36 * S], { face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const benchPlank = makeMesh('driver_bench_seat', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.78, 0.065 * S, 0.36 * S, 0.014 * S, 2, 2.4)), matWood);
    benchPlank.position.set(0, L.benchY, L.benchZ);
    const benchCushion = makeMesh('driver_bench_cushion', makeRoundedBox(L.bedW * 0.70, 0.065 * S, 0.30 * S, 0.022 * S, 2, 2.3), matLeather);
    benchCushion.position.set(0, L.benchY + 0.052 * S, L.benchZ - 0.01 * S);
    const benchBack = makeMesh('driver_bench_backrest', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.76, 0.24 * S, 0.055 * S, 0.014 * S, 2, 2.4)), matWoodDark);
    benchBack.position.set(0, L.benchY + 0.22 * S, L.benchZ - 0.18 * S);
    benchBack.rotation.x = -0.14;
    chassisPivot.add(benchPlank, benchCushion, benchBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bench_leg_f_${tag}`, [sgn * L.bedW * 0.32, L.deckTopY - 0.01 * S, L.benchZ + 0.12 * S], [sgn * L.bedW * 0.32, L.benchY, L.benchZ + 0.12 * S], 0.024 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
        makeStrutBetween(`bench_leg_r_${tag}`, [sgn * L.bedW * 0.32, L.deckTopY - 0.01 * S, L.benchZ - 0.14 * S], [sgn * L.bedW * 0.32, L.benchY + 0.24 * S, L.benchZ - 0.19 * S], 0.022 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    }
    makeStrutBetween('handbrake_lever', [-L.bedW * 0.42, L.deckTopY, L.benchZ + 0.06 * S], [-L.bedW * 0.44, L.benchY + 0.26 * S, L.benchZ + 0.14 * S], 0.016 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    const brakeGrip = makeMesh('handbrake_grip', makeRoundedBox(0.042 * S, 0.11 * S, 0.042 * S, 0.014 * S, 2, 2.4), matBrass);
    brakeGrip.position.set(-L.bedW * 0.44, L.benchY + 0.27 * S, L.benchZ + 0.145 * S);
    chassisPivot.add(brakeGrip);

    // 4. Articulated A-Frame Front Tow Hitch (hitch_pivot)
    const hitchPivot = markNamedPart(mountPivotAtLocal('hitch_pivot', chassisPivot, [0, L.axleY + 0.04 * S, L.frontAxleZ + 0.10 * S], {
        role: 'hitch_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-28, 28] }
    }));
    const hitchAngle = -openAmount * 0.18;
    const hitchHost = makeOffsetGroup(hitchPivot, 'hitch_offset', { rot: [hitchAngle, 0, 0] });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`hitch_arm_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.38 * S, 0, 0], [0, -0.02 * S, L.hitchLen], 0.032 * S, matIron, { embed: 0.03 * S, parent: hitchHost });
    }
    makeStrutBetween('hitch_crossbar', [-0.24 * S, -0.01 * S, L.hitchLen * 0.42], [0.24 * S, -0.01 * S, L.hitchLen * 0.42], 0.022 * S, matIron, { embed: 0.02 * S, parent: hitchHost });
    const hitchRingGeo = new THREE.TorusGeometry(0.075 * S, 0.022 * S, lodSeg(6, 5), lodSeg(14, 10));
    hitchRingGeo.rotateX(Math.PI * 0.5);
    const hitchRing = makeMesh('hitch_clevis_ring', hitchRingGeo, matIron);
    hitchRing.position.set(0, -0.02 * S, L.hitchLen + 0.055 * S);
    hitchHost.add(hitchRing);
    hitchRingGeo.dispose();

    // 5. Articulated Rear Tailgate (tailgate_pivot)
    const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.deckTopY, -L.bedLen * 0.5 + 0.035 * S], {
        role: 'tailgate_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-110, 0] }
    }));
    const tailgateOpenRad = -openAmount * (Math.PI * 0.54);
    const tailgateHost = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [tailgateOpenRad, 0, 0] });

    const tgPanel = makeMesh('tailgate_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.10 * S, L.tailgateH, 0.058 * S, 0.012 * S, 2, 2.4)), matPaint);
    tgPanel.position.set(0, L.tailgateH * 0.5 + 0.01 * S, 0);
    tailgateHost.add(tgPanel);
    mountSurfaceDecal('decal_tailgate_sign', tgPanel, decalTailgate, [1.18 * S, 0.42 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const strapGeo = makeRoundedBox(0.055 * S, L.tailgateH + 0.02 * S, 0.076 * S, 0.008 * S, 1, 2.4);
    for (const [idx, sx] of [-L.bedW * 0.36, 0, L.bedW * 0.36].entries()) {
        const strap = makeMesh(`tailgate_hinge_strap_${idx}`, strapGeo, matIron);
        strap.position.set(sx, L.tailgateH * 0.5 + 0.01 * S, 0);
        tailgateHost.add(strap);
    }
    strapGeo.dispose();

    // 6. Conditional Wooden Stake Side Racks
    if (hasRacks) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.rackH + 0.08 * S, 0.068 * S, 0.009 * S, 2, 2.4));
        const slatLen = L.bedLen * 0.78 + 0.14 * S;
        const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.11 * S, slatLen, 0.008 * S, 2, 2.4));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (let i = 0; i < pocketCount; i++) {
                const zP = -L.bedLen * 0.39 + (i / (pocketCount - 1)) * (L.bedLen * 0.78);
                const post = makeMesh(`rack_post_${tag}_${i}`, postGeo, matWoodDark);
                post.position.set(sgn * (L.bedW * 0.5 + 0.014 * S), L.deckTopY + L.rackH * 0.5 - 0.04 * S, zP);
                chassisPivot.add(post);
            }
            for (const [rIdx, yFrac] of [0.24, 0.56, 0.88].entries()) {
                const slat = makeMesh(`rack_slat_${tag}_${rIdx}`, slatGeo, rIdx === 1 ? matPaint : matWood);
                slat.position.set(sgn * (L.bedW * 0.5 - 0.022 * S), L.deckTopY + L.rackH * yFrac, -0.02 * S);
                chassisPivot.add(slat);
            }
        }
        postGeo.dispose();
        slatGeo.dispose();
    }

    // 7. Conditional Asymmetric Harvest Cargo (Hay Bales, Apple Crate & Burlap Sack)
    if (hasCargo) {
        const baleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.44 * S, 0.56 * S, 0.075 * S, 2, 2.2));
        const twineGeo = makeRoundedBox(0.028 * S, 0.465 * S, 0.585 * S, 0.008 * S, 1, 2.4);
        const bales = [
            { pos: [0.34 * S, L.deckTopY + 0.21 * S, -0.68 * S], rotY: 0.04 },
            { pos: [-0.36 * S, L.deckTopY + 0.21 * S, -0.08 * S], rotY: -0.08 },
            { pos: [0.06 * S, L.deckTopY + 0.63 * S, -0.44 * S], rotY: 0.24 }
        ];
        for (const [idx, b] of bales.entries()) {
            const baleGrp = makeGroup(`hay_bale_${idx}`);
            baleGrp.position.set(b.pos[0], b.pos[1], b.pos[2]);
            baleGrp.rotation.y = b.rotY;
            baleGrp.add(makeMesh(`hay_bale_body_${idx}`, baleGeo, matHay));
            for (const tx of [-0.22 * S, 0.22 * S]) {
                const twine = makeMesh(`hay_bale_twine_${idx}_${tx > 0 ? 'a' : 'b'}`, twineGeo, matLeather);
                twine.position.set(tx, 0, 0);
                baleGrp.add(twine);
            }
            chassisPivot.add(baleGrp);
        }
        baleGeo.dispose();
        twineGeo.dispose();

        // Wooden apple crate on front-right deck
        const crateGrp = makeGroup('harvest_apple_crate');
        crateGrp.position.set(-0.42 * S, L.deckTopY + 0.17 * S, -0.78 * S);
        crateGrp.rotation.y = 0.16;
        const crateBox = makeMesh('apple_crate_box', makeRoundedBox(0.56 * S, 0.34 * S, 0.46 * S, 0.016 * S, 2, 2.4), matWoodDark);
        crateGrp.add(crateBox);
        const appleGeo = new THREE.SphereGeometry(0.068 * S, lodSeg(10, 8), lodSeg(8, 6));
        for (const [aIdx, ap] of [[-0.14, 0.18, -0.10], [0.02, 0.19, -0.08], [0.16, 0.18, -0.06], [-0.08, 0.19, 0.08], [0.10, 0.18, 0.09]].entries()) {
            const apple = makeMesh(`crate_apple_${aIdx}`, appleGeo, matApple);
            apple.position.set(ap[0] * S, ap[1] * S, ap[2] * S);
            crateGrp.add(apple);
        }
        appleGeo.dispose();
        chassisPivot.add(crateGrp);

        // Burlap grain sack on front-left deck
        const sackGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0.02 * S], [0.26 * S, 0.18 * S], [0.21 * S, 0.38 * S],
            [0.09 * S, 0.48 * S], [0.14 * S, 0.56 * S], [0, 0.57 * S]
        ], lodSeg(12, 10));
        const sack = makeMesh('burlap_grain_sack', sackGeo, matBurlap);
        sack.position.set(0.42 * S, L.deckTopY - 0.01 * S, 0.34 * S);
        sack.rotation.set(0.08, 0.4, -0.10);
        chassisPivot.add(sack);
        sackGeo.dispose();
    }

    // 8. Hero Asymmetry: Under-Bed Iron Toolbox (-X), Coiled Rope (+X), Hanging Lanterns & Reflectors
    const toolbox = makeMesh('underbed_toolbox', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.56 * S, 0.018 * S, 2, 2.4)), matIron);
    toolbox.position.set(-L.bedW * 0.36, L.deckBotY - 0.11 * S, 0.04 * S);
    const toolboxClasp = makeMesh('toolbox_clasp', makeRoundedBox(0.04 * S, 0.07 * S, 0.08 * S, 0.008 * S, 1, 2.4), matBrass);
    toolboxClasp.position.set(-L.bedW * 0.36 - 0.155 * S, L.deckBotY - 0.08 * S, 0.04 * S);
    chassisPivot.add(toolbox, toolboxClasp);

    const ropeGeo = new THREE.TorusGeometry(0.14 * S, 0.028 * S, lodSeg(6, 5), lodSeg(14, 10));
    ropeGeo.rotateY(Math.PI * 0.5);
    const ropeCoil = makeMesh('side_coiled_rope', ropeGeo, matBurlap);
    ropeCoil.position.set(L.bedW * 0.5 + 0.04 * S, L.deckTopY - 0.16 * S, 0.12 * S);
    const ropeHook = makeStrutBetween('side_rope_hook', [L.bedW * 0.5 - 0.02 * S, L.deckTopY - 0.04 * S, 0.12 * S], [L.bedW * 0.5 + 0.06 * S, L.deckTopY - 0.04 * S, 0.12 * S], 0.014 * S, matIron, { embed: 0.015 * S, parent: chassisPivot });
    chassisPivot.add(ropeCoil);
    ropeGeo.dispose();

    // Hanging Brass Farm Lantern (front-left) + Rear Marker Lantern (rear-right)
    const buildLantern = (name, anchorPos, isRear) => {
        const grp = makeGroup(name);
        grp.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
        const capGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.06 * S, 0.05 * S], [0.025 * S, 0.08 * S], [0, 0.09 * S]], lodSeg(10, 8));
        const baseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.075 * S, 0.045 * S], [0.055 * S, 0.065 * S], [0, 0.065 * S]], lodSeg(10, 8));
        const globeGeo = makeLatheProfile([[0, 0], [0.052 * S, 0.01 * S], [0.062 * S, 0.075 * S], [0.052 * S, 0.14 * S], [0, 0.15 * S]], lodSeg(10, 8));
        const wickGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
        const base = makeMesh(`${name}_base`, baseGeo, matBrass);
        base.position.y = -0.22 * S;
        const globe = makeMesh(`${name}_globe`, globeGeo, matGlass, false);
        globe.position.y = -0.16 * S;
        const wick = makeMesh(`${name}_wick`, wickGeo, isRear ? matTailLight : matLanternGlow, false);
        wick.position.y = -0.09 * S;
        const cap = makeMesh(`${name}_cap`, capGeo, matBrass);
        cap.position.y = -0.02 * S;
        grp.add(base, globe, wick, cap);
        capGeo.dispose(); baseGeo.dispose(); globeGeo.dispose(); wickGeo.dispose();
        chassisPivot.add(grp);
    };

    const frontLanternAnchor = [L.bedW * 0.5 + 0.12 * S, L.deckTopY + 0.42 * S, L.bedLen * 0.5 - 0.06 * S];
    makeStrutBetween('front_lantern_arm', [L.bedW * 0.5 - 0.04 * S, L.deckTopY + 0.04 * S, L.bedLen * 0.5 - 0.06 * S], [frontLanternAnchor[0], frontLanternAnchor[1] + 0.08 * S, frontLanternAnchor[2]], 0.016 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    buildLantern('front_farm_lantern', frontLanternAnchor, false);

    const rearLanternAnchor = [-L.bedW * 0.5 - 0.10 * S, L.deckTopY + 0.14 * S, -L.bedLen * 0.5 + 0.04 * S];
    makeStrutBetween('rear_lantern_arm', [-L.bedW * 0.5 + 0.02 * S, L.deckTopY - 0.02 * S, -L.bedLen * 0.5 + 0.04 * S], [rearLanternAnchor[0], rearLanternAnchor[1] + 0.06 * S, rearLanternAnchor[2]], 0.015 * S, matIron, { embed: 0.02 * S, parent: chassisPivot });
    buildLantern('rear_marker_lantern', rearLanternAnchor, true);

    const reflGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.025 * S, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const refl = makeMesh(`rear_reflector_${sgn > 0 ? 'l' : 'r'}`, reflGeo, matTailLight, false);
        refl.position.set(sgn * (L.bedW * 0.42), L.deckTopY - 0.032 * S, -L.bedLen * 0.5 - 0.008 * S);
        chassisPivot.add(refl);
    }
    reflGeo.dispose();

    // 9. Four Heavy Agricultural Spoked Wheels (Steerable Front + Fixed Rear, radial_x AO)
    const rTireOuter = L.rWheel;
    const rRimOuter = L.rWheel * 0.72;
    const rRimInner = L.rWheel * 0.62;
    const halfTireW = L.tireW * 0.5;
    const tireGeo = makeLatheProfile([
        [0, -halfTireW * 0.45],
        [rRimInner, -halfTireW * 0.45],
        [rRimOuter, -halfTireW * 0.92],
        [rTireOuter * 0.96, -halfTireW],
        [rTireOuter, -halfTireW * 0.72],
        [rTireOuter, halfTireW * 0.72],
        [rTireOuter * 0.96, halfTireW],
        [rRimOuter, halfTireW * 0.92],
        [rRimInner, halfTireW * 0.45],
        [0, halfTireW * 0.45]
    ], lodSeg(20, 14));
    tireGeo.rotateZ(Math.PI * 0.5);

    const rimGeo = makeLatheProfile([
        [0, -halfTireW * 0.52],
        [rRimOuter * 1.01, -halfTireW * 0.52],
        [rRimOuter * 1.01, halfTireW * 0.52],
        [0, halfTireW * 0.52]
    ], lodSeg(18, 12));
    rimGeo.rotateZ(Math.PI * 0.5);

    const hubGeo = makeLatheProfile([
        [0, -halfTireW * 0.85],
        [0.095 * S, -halfTireW * 0.85],
        [0.105 * S, halfTireW * 0.65],
        [0.072 * S, halfTireW * 1.02],
        [0, halfTireW * 1.05]
    ], lodSeg(12, 10));
    hubGeo.rotateZ(Math.PI * 0.5);

    const spokeGeo = makeRoundedBox(0.036 * S, rRimInner * 1.92, 0.044 * S, 0.008 * S, 1, 2.4);

    for (const [aTag, zPos, canSteer] of [['f', L.frontAxleZ, true], ['r', L.rearAxleZ, false]]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const host = canSteer
                ? mountPivotAtLocal(`steer_${aTag}${side}_pivot`, chassisPivot, [sgn * L.trackHalfW, L.axleY, zPos], { role: 'wheel_steer', axes: ['y'], limitsDeg: { y: [-30, 30] } })
                : chassisPivot;
            const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${aTag}${side}_pivot`, host, canSteer ? [0, 0, 0] : [sgn * L.trackHalfW, L.axleY, zPos], {
                role: 'wheel_roll', axes: ['x'], limitsDeg: { x: [-360, 360] }
            }));

            const tireMesh = makeMesh(`wheel_${aTag}${side}_tire`, tireGeo, matTire);
            const rimMesh = makeMesh(`wheel_${aTag}${side}_rim`, rimGeo, matRim);
            const hubMesh = makeMesh(`wheel_${aTag}${side}_hub`, hubGeo, matHub);
            if (sgn < 0) hubMesh.rotation.y = Math.PI;
            wPivot.add(tireMesh, rimMesh, hubMesh);

            for (let sIdx = 0; sIdx < 4; sIdx++) {
                const spoke = makeMesh(`wheel_${aTag}${side}_spoke_${sIdx}`, spokeGeo, matRim);
                spoke.rotation.x = (sIdx * Math.PI) / 4;
                wPivot.add(spoke);
            }
        }
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubGeo.dispose();
    spokeGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('driver_seat', chassisPivot, [0, L.benchY + 0.08 * S, L.benchZ], [0, 0, 0], { accepts: ['character_driver'] });
    const cargoSlots = [
        [0.42 * S, L.deckTopY, 0.25 * S],
        [-0.42 * S, L.deckTopY, 0.25 * S],
        [0.42 * S, L.deckTopY, -0.75 * S],
        [-0.42 * S, L.deckTopY, -0.75 * S]
    ];
    for (const [idx, cPos] of cargoSlots.entries()) {
        addSocket(`cargo_slot_${idx + 1}`, chassisPivot, cPos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    const totalH = L.deckTopY + (hasRacks ? L.rackH : 0.45 * S);
    addCollider({
        name: 'col_wagon_body', type: 'box', parentNode: chassisPivot,
        center: [0, totalH * 0.5, 0],
        halfExtents: [L.bedW * 0.54, totalH * 0.5, L.bedLen * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_wagon_hitch', type: 'box', parentNode: hitchHost,
        center: [0, 0, L.hitchLen * 0.5],
        halfExtents: [0.36 * S, 0.12 * S, L.hitchLen * 0.54],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_wagon_tailgate', type: 'box', parentNode: tailgateHost,
        center: [0, L.tailgateH * 0.5, 0],
        halfExtents: [L.bedW * 0.48, L.tailgateH * 0.5, 0.05 * S],
        layer: 'vehicle'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            wheelRadius: Number(L.rWheel.toFixed(4)),
            wheelbase: Number((L.frontAxleZ - L.rearAxleZ).toFixed(4))
        }
    });
}