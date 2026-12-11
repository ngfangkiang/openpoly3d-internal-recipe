// Asset: power_rack_cage | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial 4-post power rack cage with multi-grip pull-up bar, articulated jammer lever arms, safety spotters, plate tree, and optional Olympic barbell.
// Hardware: hinge_mechanism (lever_pivot + lever_l_pivot) | ergonomic_furniture | bottom-only alignment

export const meta = {
    id: 'power_rack_cage',
    name: 'Power Rack Cage',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['strength_training', 'pullup_station', 'articulated_lever_arms', 'barbell_rack'],
    sceneTags: ['gym', 'fitness', 'power_rack', 'squat_cage', 'barbell', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_crimson', options: ['obsidian_crimson', 'titanium_cobalt', 'hazard_yellow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.24, min: 1.12, max: 1.44, step: 0.08 },
        hasBarbell: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Crimson Pro', values: { colorway: 'obsidian_crimson', accentColor: '', widthSpan: 1.24, hasBarbell: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Cage', values: { colorway: 'titanium_cobalt', accentColor: '', widthSpan: 1.12, hasBarbell: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Heavy Hazard', values: { colorway: 'hazard_yellow', accentColor: '', widthSpan: 1.44, hasBarbell: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Gym', values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', widthSpan: 1.28, hasBarbell: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Lever Rig', values: { colorway: 'titanium_cobalt', accentColor: '#00E5FF', widthSpan: 1.36, hasBarbell: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'olympic_dumbbell_rack', 'commercial_treadmill', 'gym_kettlebell_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_crimson', 'titanium_cobalt', 'hazard_yellow'], 'obsidian_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.12, 1.44, 1.24);
    const hasBarbell = options.hasBarbell !== undefined ? Boolean(options.hasBarbell) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasBarbell, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_crimson: { frame: '#2B303A', accent: '#C93B4B', plateA: '#C93B4B', plateB: '#2F6FD6', chrome: '#C0CBD6', rubber: '#1F2329', glow: '#FF3B6B' },
        titanium_cobalt: { frame: '#3C4552', accent: '#2F6FD6', plateA: '#2F6FD6', plateB: '#3B8C5A', chrome: '#C8D3DE', rubber: '#22262E', glow: '#00E5FF' },
        hazard_yellow: { frame: '#282C34', accent: '#E0A628', plateA: '#E0A628', plateB: '#3A414A', chrome: '#B8C4D0', rubber: '#1E2126', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const postW = 0.076 * S;
    const rackW = widthSpan * S;
    const rackD = 1.28 * S;
    const rackH = 2.12 * S;
    const baseRailH = 0.056 * S;
    const padH = 0.014 * S;
    const postX = rackW * 0.5 - postW * 0.5;
    const postZ = rackD * 0.5 - postW * 0.5 - 0.10 * S;
    const topBeamY = rackH - postW * 0.5;

    const L = strictLayout({
        S,
        rackW,
        rackD,
        rackH,
        postW,
        postX,
        postZ,
        padH,
        baseRailH,
        baseRailY: padH + baseRailH * 0.5,
        topBeamY,
        safetyY: 0.78 * S,
        jHookY: 1.24 * S,
        barbellY: 1.285 * S,
        barbellZ: postZ + postW * 0.5 + 0.058 * S,
        leverY: 1.06 * S,
        leverX: postX + postW * 0.5 + 0.036 * S,
        leverLen: 0.56 * S,
        leverMaxRad: 86 * (Math.PI / 180),
        rBar: 0.015 * S,
        rSleeve: 0.025 * S,
        rPlateLg: 0.225 * S,
        rPlateMd: 0.175 * S,
        rPeg: 0.024 * S,
        rGrip: 0.017 * S,
        hasBarbell: hasBarbell ? 1 : 0
    });

    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.72,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.36, metalness: 0.28, hdrMetalness: 0.56,
        weathering: 'subtle'
    });
    const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'knurled_grip'
    });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPlateA = makeMat('mat_plate_primary', 'secondary_trim', {
        color: pal.plateA, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matPlateB = makeMat('mat_plate_secondary', 'cloth_accent', {
        color: pal.plateB, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_timer_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDecalTimer = makeCanvasDecal('mat_decal_timer', (ctx, w, h) => {
        ctx.fillStyle = '#0B1018';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#253244';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('00:45', 28, h * 0.52, w * 0.36);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('SET 4/5', w - 28, h * 0.36, w * 0.42);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('140 KG', w - 28, h * 0.70, w * 0.42);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.24, metalness: 0.05,
        dayEmissive: '#4CE8FF', dayEmissiveIntensity: 0.24,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.35
    });

    const matDecalBrand = makeCanvasDecal('mat_decal_brand', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C0CBD6';
        ctx.lineWidth = 5;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IRONFORGE PRO-900', w * 0.5, h * 0.42, w - 56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('RATED LOAD 500 KG · HEAVY GAUGE STEEL', w * 0.5, h * 0.76, w - 56);
    }, {
        width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.42
    });

    const matDecalPlate = makeCanvasDecal('mat_decal_plate', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('20 KG', cx, cy - h * 0.25, w * 0.52);
        ctx.font = 'bold 30px monospace';
        ctx.fillText('45 LB', cx, cy + h * 0.26, w * 0.46);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.70, metalness: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(p.accent);
        if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
        if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
        if (matByName.mat_plate_primary) matByName.mat_plate_primary.color.set(p.plateA);
        if (matByName.mat_plate_secondary) matByName.mat_plate_secondary.color.set(p.plateB);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.18);
            setNightEmissive(matByName.mat_rack_glow, g, 1.55);
        }
        if (matByName.mat_decal_timer) {
            setDayEmissive(matByName.mat_decal_timer, '#4CE8FF', 0.24);
            setNightEmissive(matByName.mat_decal_timer, '#00E5FF', 1.35);
        }
    });

    // ---- 1. Floor Rubber Pads & Heavy Steel Base Skids ----
    const padGeo = makeRoundedBox(L.postW * 1.65, L.padH, 0.22 * S, 0.006 * S, 2, 2.5);
    const footPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.48, 0.014 * S, 0.18 * S, 0.005 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.006 * S, 0.011 * S], [0, 0.011 * S]], 6);
    const baseRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.baseRailH, L.rackD, 0.010 * S, 2, 2.55));
    const postH = L.rackH - L.baseRailH - L.padH + 0.018 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.011 * S, 2, 2.55));
    const holeStripGeo = makeRoundedBox(0.020 * S, postH * 0.72, 0.008 * S, 0.003 * S, 1, 2.6);

    const leftFrameParts = [];
    const rightFrameParts = [];
    const topParts = [];
    const rearParts = [];

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * L.postX;
        const rail = markNamedPart(makeMesh(`rack_base_rail_${sideTag}`, baseRailGeo, matFrame));
        rail.position.set(px, L.baseRailY, 0);
        animGroup.add(rail);
        (sx > 0 ? leftFrameParts : rightFrameParts).push(rail);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const padZ = sz * (L.rackD * 0.5 - 0.11 * S);
            const pad = makeMesh(`rack_floor_pad_${sideTag}_${zTag}`, padGeo, matRubber);
            pad.position.set(px, L.padH * 0.5, padZ);
            const plate = makeMesh(`rack_foot_plate_${sideTag}_${zTag}`, footPlateGeo, matAccent);
            plate.position.set(px, L.padH + 0.007 * S, padZ);
            animGroup.add(pad, plate);

            for (const bx of [-1, 1]) {
                const bolt = makeMesh(`rack_foot_bolt_${sideTag}_${zTag}_${bx > 0 ? 'a' : 'b'}`, boltGeo, matChrome, false);
                bolt.position.set(px + bx * L.postW * 0.52, L.padH + 0.012 * S, padZ + sz * 0.055 * S);
                animGroup.add(bolt);
            }

            const pz = sz * L.postZ;
            const post = markNamedPart(makeMesh(`rack_post_${sideTag}_${zTag}`, postGeo, matFrame));
            post.position.set(px, L.padH + L.baseRailH - 0.012 * S + postH * 0.5, pz);
            animGroup.add(post);
            (sx > 0 ? leftFrameParts : rightFrameParts).push(post);

            const strip = makeMesh(`rack_hole_strip_${sideTag}_${zTag}`, holeStripGeo, matChrome, false);
            strip.position.set(px, L.padH + L.baseRailH + postH * 0.48, pz + sz * (L.postW * 0.5 + 0.003 * S));
            animGroup.add(strip);
        }

        // Top side rail connecting front and rear uprights
        const topSideRail = markNamedPart(makeMesh(`rack_top_rail_${sideTag}`, makeRoundedBox(L.postW + 0.008 * S, L.postW, L.postZ * 2 + L.postW + 0.04 * S, 0.011 * S, 2, 2.55), matFrame));
        topSideRail.position.set(px, L.topBeamY, 0);
        animGroup.add(topSideRail);
        (sx > 0 ? leftFrameParts : rightFrameParts).push(topSideRail);
    }

    // Rear lower base crossbar + bolted gusset triangles
    const innerSpanX = L.rackW - L.postW * 2 + 0.02 * S;
    const rearBaseBar = markNamedPart(makeMesh('rack_base_rear_bar', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX, L.baseRailH * 0.92, L.postW * 0.92, 0.009 * S, 2, 2.55)), matFrame));
    rearBaseBar.position.set(0, L.baseRailY, -L.postZ);
    animGroup.add(rearBaseBar);
    rearParts.push(rearBaseBar);

    const gussetPts = [[0, 0], [0.18 * S, 0], [0.18 * S, 0.025 * S], [0.025 * S, 0.18 * S], [0, 0.18 * S]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const gBot = makeMesh(`rack_gusset_bot_${tag}`, gussetGeo, matAccent);
        gBot.position.set(sx * (L.postX - L.postW * 0.5 + 0.006 * S), L.padH + L.baseRailH - 0.008 * S, -L.postZ);
        if (sx > 0) gBot.rotation.y = Math.PI;
        const gTop = makeMesh(`rack_gusset_top_${tag}`, gussetGeo, matAccent);
        gTop.position.set(sx * (L.postX - L.postW * 0.5 + 0.006 * S), L.topBeamY - L.postW * 0.5 + 0.006 * S, -L.postZ);
        gTop.rotation.set(Math.PI, sx > 0 ? Math.PI : 0, 0);
        animGroup.add(gBot, gTop);
    }

    // ---- 2. Top Rear Header, Nameplate, Pull-Up Bar & Overhead Timer/LED ----
    const rearHeaderH = 0.17 * S;
    const rearHeader = markNamedPart(makeMesh('rack_top_rear_header', makeRecessedPanel(innerSpanX, rearHeaderH, L.postW * 0.86, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matFrame));
    rearHeader.position.set(0, L.topBeamY - 0.045 * S, -L.postZ);
    animGroup.add(rearHeader);
    topParts.push(rearHeader);

    const brandPlaqueRear = makeMesh('rack_brand_plaque_rear', bakeConvexEdgeHighlight(makeRoundedBox(innerSpanX * 0.72, rearHeaderH * 0.62, 0.014 * S, 0.004 * S, 1, 2.6)), matAccent);
    brandPlaqueRear.position.set(0, L.topBeamY - 0.045 * S, -L.postZ - L.postW * 0.43 - 0.006 * S);
    animGroup.add(brandPlaqueRear);
    mountSurfaceDecal('decal_brand_rear', brandPlaqueRear, matDecalBrand, [innerSpanX * 0.68, rearHeaderH * 0.54], { face: '-z', surfaceOffset: 0.0045 });

    // Front upper crossmember housing timer + LED bar
    const frontHeader = markNamedPart(makeMesh('rack_top_front_header', makeRecessedPanel(innerSpanX, 0.125 * S, L.postW * 0.90, 0.018 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }), matFrame));
    frontHeader.position.set(0, L.topBeamY - 0.022 * S, L.postZ - 0.08 * S);
    animGroup.add(frontHeader);
    topParts.push(frontHeader);

    const timerScreenW = Math.min(0.42 * S, innerSpanX * 0.46);
    const timerScreenH = 0.086 * S;
    const timerHousing = makeMesh('rack_timer_housing', makeRoundedBox(timerScreenW + 0.022 * S, timerScreenH + 0.016 * S, 0.026 * S, 0.006 * S, 2, 2.5), matRubber);
    timerHousing.position.set(0, L.topBeamY - 0.022 * S, L.postZ - 0.08 * S + L.postW * 0.45 + 0.008 * S);
    animGroup.add(timerHousing);
    mountSurfaceDecal('decal_rep_timer', timerHousing, matDecalTimer, [timerScreenW, timerScreenH], { face: '+z', surfaceOffset: 0.004 });

    const timerGlass = makeMesh('rack_timer_glass', makeRoundedBox(timerScreenW + 0.004 * S, timerScreenH + 0.004 * S, 0.004 * S, 0.002 * S, 1, 2.6), matGlass, false);
    timerGlass.position.set(0, L.topBeamY - 0.022 * S, L.postZ - 0.08 * S + L.postW * 0.45 + 0.027 * S);
    animGroup.add(timerGlass);

    const ledStrip = makeMesh('rack_overhead_led_strip', makeRoundedBox(innerSpanX * 0.74, 0.016 * S, 0.024 * S, 0.006 * S, 1, 2.6), matGlow, false);
    ledStrip.position.set(0, L.topBeamY - 0.092 * S, L.postZ - 0.08 * S);
    animGroup.add(ledStrip);

    // Multi-grip pull-up bar across front uprights
    const pullupY = L.topBeamY + 0.012 * S;
    const pullupZ = L.postZ + 0.065 * S;
    makeStrutBetween('rack_pullup_bar_main', [-L.postX, pullupY, pullupZ], [L.postX, pullupY, pullupZ], L.rGrip, matChrome, { parent: animGroup, embed: 0.02 * S });
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`rack_pullup_mount_${tag}`, [sx * L.postX, L.topBeamY, L.postZ], [sx * L.postX, pullupY, pullupZ], 0.022 * S, matAccent, { parent: animGroup, embed: 0.018 * S });
        const gripCurve = [
            [sx * 0.16 * S, pullupY, pullupZ],
            [sx * 0.18 * S, pullupY + 0.02 * S, pullupZ + 0.12 * S],
            [sx * 0.24 * S, pullupY + 0.01 * S, pullupZ + 0.19 * S]
        ];
        const gripHandle = makeMesh(`rack_pullup_grip_${tag}`, makeTaperedTube(gripCurve, L.rGrip * 1.12, 10, 10, { capEnds: true }), matRubber);
        animGroup.add(gripHandle);
        topParts.push(gripHandle);
    }

    // ---- 3. Safety Spotter Bars & Heavy J-Hooks ----
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.11 * S, L.postW + 0.028 * S, 0.008 * S, 2, 2.5));
    const safetySpanZ = L.postZ * 2 - L.postW + 0.02 * S;
    const safetyBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, safetySpanZ, 0.008 * S, 2, 2.55));
    const safetyPadGeo = makeRoundedBox(0.048 * S, 0.014 * S, safetySpanZ * 0.92, 0.005 * S, 1, 2.6);

    const jHookPts = [
        [0, 0.095 * S], [0.028 * S, 0.095 * S], [0.028 * S, 0.018 * S],
        [0.088 * S, 0.018 * S], [0.088 * S, 0.048 * S], [0.112 * S, 0.048 * S],
        [0.112 * S, -0.014 * S], [0, -0.014 * S]
    ];
    const jHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jHookPts, L.postW * 0.92, 0.005 * S, { axis: 'x', bevelSegments: 2 }));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const px = sx * L.postX;
        const sBar = markNamedPart(makeMesh(`rack_safety_bar_${tag}`, safetyBarGeo, matFrame));
        sBar.position.set(px, L.safetyY, 0);
        const sPad = makeMesh(`rack_safety_pad_${tag}`, safetyPadGeo, matRubber);
        sPad.position.set(px, L.safetyY + 0.029 * S, 0);
        animGroup.add(sBar, sPad);

        for (const sz of [-1, 1]) {
            const col = makeMesh(`rack_safety_collar_${tag}_${sz > 0 ? 'f' : 'b'}`, collarGeo, matAccent);
            col.position.set(px, L.safetyY, sz * L.postZ);
            animGroup.add(col);
        }

        const jCollar = makeMesh(`rack_jhook_collar_${tag}`, collarGeo, matAccent);
        jCollar.position.set(px, L.jHookY, L.postZ);
        const jHook = markNamedPart(makeMesh(`rack_jhook_${tag}`, jHookGeo, matFrame));
        jHook.position.set(px, L.jHookY - 0.022 * S, L.postZ + L.postW * 0.5 - 0.012 * S);
        const jPad = makeMesh(`rack_jhook_pad_${tag}`, makeRoundedBox(L.postW * 0.84, 0.012 * S, 0.064 * S, 0.004 * S, 1, 2.6), matRubber);
        jPad.position.set(px, L.jHookY + 0.002 * S, L.postZ + L.postW * 0.5 + 0.046 * S);
        animGroup.add(jCollar, jHook, jPad);
    }

    // ---- 4. Articulated Twin Jammer / Dip Lever Arms (Zeroed Pivots) ----
    const armBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.leverLen, 0.052 * S, 0.009 * S, 2, 2.55));
    const pinGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.092 * S], [0, 0.092 * S]], 10);
    const gripGeo = makeLatheProfile([[0, 0], [L.rGrip * 1.15, 0], [L.rGrip * 1.15, 0.16 * S], [0, 0.16 * S]], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pivotName = sx < 0 ? 'lever_pivot' : 'lever_l_pivot';
        const px = sx * L.postX;
        const bracket = makeMesh(`rack_lever_bracket_${tag}`, makeRoundedBox(0.052 * S, 0.11 * S, 0.088 * S, 0.008 * S, 2, 2.5), matAccent);
        bracket.position.set(px + sx * (L.postW * 0.5 + 0.016 * S), L.leverY, L.postZ + 0.012 * S);
        animGroup.add(bracket);

        const leverPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sx * L.leverX, L.leverY, L.postZ + 0.018 * S], {
            role: 'lever_arm', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-90, 0] }, defaultOpenRatio: openAmount
        }));
        const leverOff = makeOffsetGroup(leverPivot, `lever_${tag}_offset`, { rot: [-openAmount * L.leverMaxRad, 0, 0] });

        const hub = makeMesh(`rack_lever_hub_${tag}`, pinGeo, matChrome);
        hub.rotation.z = Math.PI * 0.5;
        hub.position.set(0.046 * S, 0, 0);
        const arm = markNamedPart(makeMesh(`rack_lever_arm_${tag}`, armBeamGeo, matFrame));
        arm.position.set(sx * 0.018 * S, -L.leverLen * 0.5 + 0.025 * S, 0);
        const handleBase = makeMesh(`rack_lever_handle_mount_${tag}`, makeRoundedBox(0.064 * S, 0.064 * S, 0.068 * S, 0.008 * S, 2, 2.5), matAccent);
        handleBase.position.set(sx * 0.018 * S, -L.leverLen + 0.04 * S, 0.018 * S);
        const handleGrip = makeMesh(`rack_lever_grip_${tag}`, gripGeo, matRubber);
        handleGrip.rotation.x = Math.PI * 0.5;
        handleGrip.position.set(sx * 0.018 * S, -L.leverLen + 0.04 * S, 0.042 * S);
        const weightHorn = makeMesh(`rack_lever_horn_${tag}`, gripGeo, matChrome);
        weightHorn.rotation.z = -sx * Math.PI * 0.5;
        weightHorn.position.set(sx * 0.042 * S, -L.leverLen + 0.04 * S, 0);
        leverOff.add(hub, arm, handleBase, handleGrip, weightHorn);
    }

    // ---- 5. Rear Weight Plate Storage Tree & Asymmetric Accessories (Back-3/4 Polish) ----
    const pegLen = 0.24 * S;
    const pegGeo = makeLatheProfile([
        [0, 0], [L.rPeg * 1.45, 0], [L.rPeg * 1.45, 0.022 * S],
        [L.rPeg, 0.024 * S], [L.rPeg, pegLen - 0.012 * S],
        [L.rPeg * 0.85, pegLen], [0, pegLen]
    ], 12);

    const makePlateGeo = (outerR, thick) => makeLatheProfile([
        [L.rSleeve + 0.002 * S, 0],
        [outerR * 0.34, 0],
        [outerR * 0.42, thick * 0.16],
        [outerR * 0.84, thick * 0.16],
        [outerR * 0.90, 0],
        [outerR - 0.010 * S, 0],
        [outerR, thick * 0.22],
        [outerR, thick * 0.78],
        [outerR - 0.010 * S, thick],
        [outerR * 0.90, thick],
        [outerR * 0.84, thick * 0.84],
        [outerR * 0.42, thick * 0.84],
        [outerR * 0.34, thick],
        [L.rSleeve + 0.002 * S, thick]
    ], 22);

    const plateLgGeo = makePlateGeo(L.rPlateLg, 0.048 * S);
    const plateMdGeo = makePlateGeo(L.rPlateMd, 0.036 * S);

    const pegHeights = [0.46 * S, 0.92 * S];
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * (L.postX + L.postW * 0.5 - 0.008 * S);
        for (const [ti, py] of pegHeights.entries()) {
            const peg = markNamedPart(makeMesh(`rack_plate_peg_${sideTag}_${ti + 1}`, pegGeo, matChrome));
            peg.rotation.z = -sx * Math.PI * 0.5;
            peg.position.set(px, py, -L.postZ);
            animGroup.add(peg);
            rearParts.push(peg);

            const storedPlate = makeMesh(
                `rack_stored_plate_${sideTag}_${ti + 1}`,
                ti === 0 ? plateLgGeo : plateMdGeo,
                ti === 0 ? matPlateA : matPlateB
            );
            storedPlate.rotation.z = -sx * Math.PI * 0.5;
            storedPlate.position.set(px + sx * 0.042 * S, py, -L.postZ);
            animGroup.add(storedPlate);
            rearParts.push(storedPlate);
        }
    }

    // Asymmetric rear-left vertical bar holder + rear-right chalk & accessory tray
    const barHolderGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.26 * S], [0.032 * S, 0.26 * S], [0.032 * S, 0.02 * S], [0, 0.02 * S]], 12);
    const barHolder = markNamedPart(makeMesh('rack_rear_bar_holder', barHolderGeo, matAccent));
    barHolder.position.set(L.postX - 0.14 * S, L.padH + L.baseRailH - 0.008 * S, -L.postZ - L.postW * 0.5 - 0.042 * S);
    animGroup.add(barHolder);
    rearParts.push(barHolder);

    const chalkShelf = markNamedPart(makeMesh('rack_rear_chalk_shelf', makeRecessedPanel(0.26 * S, 0.055 * S, 0.16 * S, 0.016 * S, 0.036 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
    chalkShelf.position.set(-L.postX + 0.18 * S, 1.02 * S, -L.postZ - L.postW * 0.5 - 0.074 * S);
    const chalkBlock = makeMesh('rack_chalk_block', makeRoundedBox(0.085 * S, 0.042 * S, 0.085 * S, 0.010 * S, 2, 2.3), makeMat('mat_chalk_white', 'stone_mineral', { color: '#EEF5FB', roughness: 0.92, metalness: 0.0 }));
    chalkBlock.position.set(-L.postX + 0.18 * S, 1.045 * S, -L.postZ - L.postW * 0.5 - 0.074 * S);
    chalkBlock.rotation.y = 0.22;
    animGroup.add(chalkShelf, chalkBlock);
    rearParts.push(chalkShelf);

    // ---- 6. Optional Racked Olympic Barbell & Loaded Bumper Plates ----
    if (hasBarbell) {
        const shaftHalf = L.postX + 0.16 * S;
        const sleeveLen = 0.34 * S;
        const barShaftGeo = makeLatheProfile([
            [0, -shaftHalf], [L.rBar, -shaftHalf], [L.rBar, shaftHalf], [0, shaftHalf]
        ], 12);
        const barShaft = markNamedPart(makeMesh('olympic_barbell_shaft', barShaftGeo, matChrome));
        barShaft.rotation.z = Math.PI * 0.5;
        barShaft.position.set(0, L.barbellY, L.barbellZ);
        animGroup.add(barShaft);
        barShaftGeo.dispose();

        const sleeveGeo = makeLatheProfile([
            [0, 0], [L.rSleeve * 1.48, 0], [L.rSleeve * 1.48, 0.028 * S],
            [L.rSleeve, 0.030 * S], [L.rSleeve, sleeveLen - 0.010 * S],
            [L.rSleeve * 0.88, sleeveLen], [0, sleeveLen]
        ], 14);
        const collarClampGeo = makeLatheProfile([
            [0, 0], [L.rSleeve * 1.56, 0], [L.rSleeve * 1.56, 0.036 * S], [0, 0.036 * S]
        ], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const sleeveStartX = sx * shaftHalf;
            const sleeve = makeMesh(`olympic_barbell_sleeve_${tag}`, sleeveGeo, matChrome);
            sleeve.rotation.z = -sx * Math.PI * 0.5;
            sleeve.position.set(sleeveStartX, L.barbellY, L.barbellZ);

            const plateOuter = markNamedPart(makeMesh(`barbell_plate_20kg_${tag}`, plateLgGeo, matPlateA));
            plateOuter.rotation.z = -sx * Math.PI * 0.5;
            plateOuter.position.set(sleeveStartX + sx * 0.036 * S, L.barbellY, L.barbellZ);

            const plateMid = makeMesh(`barbell_plate_10kg_${tag}`, plateMdGeo, matPlateB);
            plateMid.rotation.z = -sx * Math.PI * 0.5;
            plateMid.position.set(sleeveStartX + sx * 0.090 * S, L.barbellY, L.barbellZ);

            const clampCollar = makeMesh(`barbell_collar_${tag}`, collarClampGeo, matRubber);
            clampCollar.rotation.z = -sx * Math.PI * 0.5;
            clampCollar.position.set(sleeveStartX + sx * 0.132 * S, L.barbellY, L.barbellZ);

            animGroup.add(sleeve, plateOuter, plateMid, clampCollar);
            mountSurfaceDecal(`decal_plate_20kg_${tag}`, plateOuter, matDecalPlate, [L.rPlateLg * 1.55, L.rPlateLg * 1.55], {
                face: sx > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
            });
        }
        sleeveGeo.dispose();
        collarClampGeo.dispose();
    }

    padGeo.dispose();
    footPlateGeo.dispose();
    boltGeo.dispose();
    baseRailGeo.dispose();
    postGeo.dispose();
    holeStripGeo.dispose();
    gussetGeo.dispose();
    collarGeo.dispose();
    safetyBarGeo.dispose();
    safetyPadGeo.dispose();
    jHookGeo.dispose();
    armBeamGeo.dispose();
    pinGeo.dispose();
    gripGeo.dispose();
    pegGeo.dispose();
    plateLgGeo.dispose();
    plateMdGeo.dispose();
    barHolderGeo.dispose();

    // ---- 7. Hardware Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, 0.45 * S, 0], [0, 0, 0], { accepts: ['character_driver', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.safetyY + 0.036 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, 0.01 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.rackH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(leftFrameParts, { name: 'col_rack_frame_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(rightFrameParts, { name: 'col_rack_frame_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(topParts, { name: 'col_rack_top_header', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(rearParts, { name: 'col_rack_rear_base', type: 'box', parentNode: animGroup, layer: 'prop' });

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