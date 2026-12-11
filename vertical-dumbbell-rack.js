// Asset: vertical_dumbbell_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Industrial A-frame vertical dumbbell tower with rubber-lined cradles, graduated hex dumbbells, and rear service spine.
export const meta = {
    id: 'vertical_dumbbell_rack',
    name: 'Vertical Dumbbell Rack',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_storage_rack', 'dumbbell_holder', 'fitness_equipment'],
    sceneTags: ['gym', 'fitness', 'dumbbell', 'rack', 'weights', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_crimson', options: ['iron_crimson', 'titanium_volt', 'obsidian_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 6, step: 1 },
        loadoutMode: { type: 'select', group: 'structure', default: 'full_set', options: ['full_set', 'partial_use', 'empty_frame'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Crimson 5-Tier', values: { colorway: 'iron_crimson', accentColor: '', tierCount: 5, loadoutMode: 'full_set', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3-Tier Studio', values: { colorway: 'titanium_volt', accentColor: '', tierCount: 3, loadoutMode: 'full_set', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro 6-Tier Heavy Tower', values: { colorway: 'obsidian_brass', accentColor: '', tierCount: 6, loadoutMode: 'full_set', nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Active Gym', values: { colorway: 'titanium_volt', accentColor: '#00E5FF', tierCount: 5, loadoutMode: 'partial_use', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Empty 4-Tier A-Frame', values: { colorway: 'iron_crimson', accentColor: '#FF9E2C', tierCount: 4, loadoutMode: 'empty_frame', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'olympic_barbell_rack', 'kettlebell_storage_tree', 'commercial_treadmill_pro'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_crimson', 'titanium_volt', 'obsidian_brass'], 'iron_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 3, 6, 5);
    const loadoutMode = pick(options.loadoutMode, ['full_set', 'partial_use', 'empty_frame'], 'full_set');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, loadoutMode, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_crimson: { frame: '#2E343E', trim: '#C93B4B', rubber: '#22262D', chrome: '#C4CFD9', glow: '#FF3B6B' },
        titanium_volt: { frame: '#485260', trim: '#9ED62F', rubber: '#252930', chrome: '#CDD7E0', glow: '#00E5FF' },
        obsidian_brass: { frame: '#242830', trim: '#D4A24C', rubber: '#1E2126', chrome: '#B8C4D0', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_crimson;
    const trimHex = resolveHex(accentColor, pal.trim);
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierStepY = 0.165 * S;
    const footH = 0.032 * S;
    const baseRailH = 0.052 * S;
    const baseTopY = footH + baseRailH - 0.008 * S;
    const topCapH = 0.056 * S;
    const rackH = baseTopY + 0.15 * S + tierCount * tierStepY + topCapH;

    const L = strictLayout({
        S, tierCount, tierStepY, footH, baseRailH, baseTopY, topCapH, rackH,
        baseW: 0.56 * S, baseD: 0.48 * S, railW: 0.068 * S,
        botColX: 0.185 * S, topColX: 0.088 * S,
        colThickX: 0.064 * S, colThickZ: 0.072 * S,
        topCapW: 0.28 * S, topCapD: 0.17 * S,
        cradleZ: 0.058 * S, rFoot: 0.034 * S, rBolt: 0.011 * S,
        smoothness: roleProfile.smoothness || 2.55
    });

    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
        color: trimHex, roughness: 0.34, metalness: 0.38, hdrMetalness: 0.68
    });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_rack_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matBrandDecal = makeCanvasDecal('mat_rack_brand_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = trimHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = trimHex;
        ctx.fillRect(28, 30, w - 56, 14);
        ctx.fillStyle = '#EEF4FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('IRON PRO', w * 0.5, h * 0.44, w - 72);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(`${tierCount}-TIER · 5-30 KG`, w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.22, transparent: false });

    const matRearSpecDecal = makeCanvasDecal('mat_rack_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B34';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9AA6B4';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 32px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MAX LOAD 250 KG', w * 0.5, h * 0.36, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('OP3D-GYM-V1', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.30, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
        const tHex = rHex(applied.accentColor, p.trim);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(tHex);
        if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
        if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
        if (matByName.mat_rack_led) {
            matByName.mat_rack_led.color.set(gHex);
            setDayEmissive(matByName.mat_rack_led, gHex, 0.18);
            setNightEmissive(matByName.mat_rack_led, gHex, 1.65);
        }
    });

    const hexPoints = (r) => {
        const pts = [];
        for (let k = 0; k < 6; k++) {
            const a = (k * Math.PI) / 3 + Math.PI / 6;
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.45],
        [L.rFoot * 0.86, L.footH * 0.85], [L.rFoot * 0.62, L.footH], [0, L.footH]
    ], 12);
    const footCollarGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.72, 0], [L.rFoot * 0.72, 0.014 * S], [0, 0.014 * S]
    ], 10);
    const boltGeo = makeLatheProfile([
        [0, 0], [L.rBolt, 0], [L.rBolt, 0.012 * S], [L.rBolt * 0.75, 0.016 * S], [0, 0.016 * S]
    ], 6);

    const railX = L.baseW * 0.5 - L.railW * 0.5;
    const baseRailY = L.footH + L.baseRailH * 0.5 - 0.008 * S;
    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        const rail = markNamedPart(makeMesh(
            `rack_base_rail_${tagX}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.baseRailH, L.baseD, 0.012 * S, 2, L.smoothness)),
            matFrame
        ));
        rail.position.set(sx * railX, baseRailY, 0);
        animGroup.add(rail);

        for (const sz of [-1, 1]) {
            const tag = `${tagX}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * railX;
            const fz = sz * (L.baseD * 0.5 - 0.055 * S);
            const foot = makeMesh(`rack_foot_${tag}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`rack_foot_collar_${tag}`, footCollarGeo, matChrome);
            collar.position.set(fx, L.footH - 0.006 * S, fz);
            const cap = makeMesh(
                `rack_rail_endcap_${tag}`,
                makeRoundedBox(L.railW + 0.010 * S, L.baseRailH + 0.008 * S, 0.024 * S, 0.009 * S, 2, 2.4),
                matRubber
            );
            cap.position.set(fx, baseRailY, sz * (L.baseD * 0.5 + 0.006 * S));
            animGroup.add(foot, collar, cap);
        }
    }

    const crossW = L.baseW - L.railW * 1.65;
    for (const sz of [-1, 1]) {
        const cross = makeMesh(
            `rack_base_cross_${sz > 0 ? 'f' : 'b'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(crossW, L.baseRailH - 0.010 * S, 0.054 * S, 0.010 * S, 2, L.smoothness)),
            matFrame
        );
        cross.position.set(0, baseRailY, sz * (L.baseD * 0.30));
        animGroup.add(cross);
    }

    const basePlate = markNamedPart(makeMesh(
        'rack_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - L.railW * 1.4, 0.024 * S, L.baseD * 0.62, 0.008 * S, 2, L.smoothness)),
        matFrame
    ));
    basePlate.position.set(0, baseRailY + L.baseRailH * 0.5 - 0.004 * S, 0);
    animGroup.add(basePlate);

    const colBotY = L.baseTopY;
    const colTopY = L.rackH - L.topCapH;
    const colSpanY = colTopY - colBotY;
    const colDx = L.botColX - L.topColX;
    const colLen = Math.hypot(colDx, colSpanY) + 0.036 * S;
    const colTiltRad = Math.atan2(colDx, colSpanY);
    const evalColCenterX = (y) => {
        const t = clamp((y - colBotY) / Math.max(0.01, colSpanY), 0, 1, 0);
        return L.botColX + (L.topColX - L.botColX) * t;
    };

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const col = markNamedPart(makeMesh(
            `rack_column_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.colThickX, colLen, L.colThickZ, 0.012 * S, 2, L.smoothness)),
            matFrame
        ));
        col.position.set(sgn * (L.botColX + L.topColX) * 0.5, (colBotY + colTopY) * 0.5, 0);
        col.rotation.z = sgn * colTiltRad;
        animGroup.add(col);

        const boot = makeMesh(
            `rack_col_boot_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.colThickX + 0.030 * S, 0.056 * S, L.colThickZ + 0.032 * S, 0.010 * S, 2, L.smoothness)),
            matTrim
        );
        boot.position.set(sgn * L.botColX, colBotY + 0.018 * S, 0);
        animGroup.add(boot);

        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`rack_boot_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sgn * L.botColX, colBotY + 0.018 * S, sz * (L.colThickZ * 0.5 + 0.014 * S));
            bolt.rotation.x = sz * Math.PI * 0.5;
            animGroup.add(bolt);
        }
    }

    const spineBotW = L.botColX * 2 - L.colThickX * 0.35;
    const spineTopW = L.topColX * 2 - L.colThickX * 0.35;
    const spinePts = [
        [-spineBotW * 0.5, colBotY + 0.01 * S],
        [spineBotW * 0.5, colBotY + 0.01 * S],
        [spineTopW * 0.5, colTopY + 0.01 * S],
        [-spineTopW * 0.5, colTopY + 0.01 * S]
    ];
    const spineMesh = markNamedPart(makeMesh(
        'rack_center_spine',
        bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, 0.036 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 })),
        matFrame
    ));
    animGroup.add(spineMesh);

    const frontPlaqueW = Math.min(spineTopW * 0.92, 0.145 * S);
    const frontPlaqueH = 0.078 * S;
    const frontPlaque = markNamedPart(makeMesh(
        'rack_front_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(frontPlaqueW, frontPlaqueH, 0.016 * S, 0.005 * S, 2, 2.5)),
        matTrim
    ));
    frontPlaque.position.set(0, colTopY - frontPlaqueH * 0.5 - 0.045 * S, 0.018 * S + 0.006 * S);
    animGroup.add(frontPlaque);
    mountSurfaceDecal('rack_brand_decal_mesh', frontPlaque, matBrandDecal, [frontPlaqueW * 0.90, frontPlaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0035 * S
    });

    const rearBayW = Math.min(spineBotW * 0.62, 0.18 * S);
    const rearBayH = colSpanY * 0.44;
    const rearBay = markNamedPart(makeMesh(
        'rack_rear_service_bay',
        makeRecessedPanel(rearBayW, rearBayH, 0.024 * S, 0.016 * S, 0.014 * S, 0.005 * S, { face: '-z' }),
        matFrame
    ));
    rearBay.position.set(0, colBotY + colSpanY * 0.42, -0.018 * S - 0.008 * S);
    animGroup.add(rearBay);

    const rearPlate = makeMesh(
        'rack_rear_spec_plate',
        makeRoundedBox(rearBayW * 0.72, 0.064 * S, 0.010 * S, 0.003 * S, 1, 2.6),
        matChrome
    );
    mountOnBounds(rearPlate, rearBay, '-z', 0.001 * S, [0, rearBayH * 0.18, 0], animGroup);
    mountSurfaceDecal('rack_rear_spec_decal_mesh', rearPlate, matRearSpecDecal, [rearBayW * 0.66, 0.056 * S], {
        face: '-z', surfaceOffset: 0.0035 * S
    });

    for (let r = 0; r < 2; r++) {
        const ry = colBotY + colSpanY * (0.24 + r * 0.52);
        const rw = evalColCenterX(ry) * 2 + L.colThickX * 0.35;
        const rib = makeMesh(
            `rack_rear_rib_${r + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(rw, 0.028 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
            matTrim
        );
        rib.position.set(0, ry, -L.colThickZ * 0.5 - 0.002 * S);
        animGroup.add(rib);
    }

    const rearHandleGeo = makeTaperedTube([
        [-0.055 * S, colTopY - 0.06 * S, -0.018 * S],
        [-0.055 * S, colTopY - 0.06 * S, -0.072 * S],
        [0.055 * S, colTopY - 0.06 * S, -0.072 * S],
        [0.055 * S, colTopY - 0.06 * S, -0.018 * S]
    ], 0.010 * S, 16, 8);
    const rearHandle = markNamedPart(makeMesh('rack_rear_carry_handle', rearHandleGeo, matChrome));
    animGroup.add(rearHandle);
    rearHandleGeo.dispose();

    const topCap = markNamedPart(makeMesh(
        'rack_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.topCapW, L.topCapH, L.topCapD, 0.014 * S, 2, L.smoothness)),
        matFrame
    ));
    topCap.position.set(0, L.rackH - L.topCapH * 0.5, 0);
    animGroup.add(topCap);

    const topAccentLip = makeMesh(
        'rack_top_trim_collar',
        makeRoundedBox(L.topCapW + 0.012 * S, 0.016 * S, L.topCapD + 0.012 * S, 0.006 * S, 2, 2.5),
        matTrim
    );
    topAccentLip.position.set(0, L.rackH - L.topCapH + 0.008 * S, 0);
    animGroup.add(topAccentLip);

    const topLed = markNamedPart(makeMesh(
        'rack_status_led_strip',
        makeRoundedBox(L.topCapW * 0.70, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.6),
        matGlow,
        false
    ));
    topLed.position.set(0, L.rackH - L.topCapH * 0.5, L.topCapD * 0.5 + 0.002 * S);
    animGroup.add(topLed);

    const topTrayPad = makeMesh(
        'rack_top_rubber_tray',
        makeRoundedBox(L.topCapW * 0.78, 0.010 * S, L.topCapD * 0.74, 0.004 * S, 1, 2.5),
        matRubber
    );
    topTrayPad.position.set(0, L.rackH + 0.003 * S, 0);
    animGroup.add(topTrayPad);

    const saddleShape = [
        [-0.036 * S, 0.022 * S], [-0.026 * S, 0.022 * S], [-0.018 * S, -0.004 * S],
        [0.018 * S, -0.004 * S], [0.026 * S, 0.022 * S], [0.036 * S, 0.022 * S],
        [0.032 * S, -0.018 * S], [-0.032 * S, -0.018 * S]
    ];
    const saddleGeo = makeBeveledExtrude(saddleShape, L.cradleZ, 0.004 * S, { axis: 'z', bevelSegments: 2 });

    const activeDumbbellTiers = loadoutMode === 'empty_frame'
        ? 0
        : (loadoutMode === 'partial_use' ? Math.max(1, tierCount - 2) : tierCount);

    let socketIdx = 1;
    for (let i = 0; i < tierCount; i++) {
        const u = tierCount > 1 ? i / (tierCount - 1) : 0.5;
        const yTier = L.baseTopY + 0.125 * S + i * L.tierStepY;
        const rBell = (0.070 - u * 0.024) * S;
        const bellThick = (0.054 - u * 0.016) * S;
        const handleLen = (0.122 - u * 0.008) * S;
        const rHandle = (0.0155 - u * 0.0025) * S;

        const colOuterX = evalColCenterX(yTier) + L.colThickX * 0.5;
        const cradleX = colOuterX + rBell + 0.022 * S;
        const armLen = (cradleX - colOuterX) + 0.034 * S;

        const handleGeo = makeLatheProfile([
            [0, -handleLen * 0.5],
            [rHandle * 1.32, -handleLen * 0.5],
            [rHandle * 1.32, -handleLen * 0.38],
            [rHandle * 0.94, -handleLen * 0.30],
            [rHandle * 1.12, 0],
            [rHandle * 0.94, handleLen * 0.30],
            [rHandle * 1.32, handleLen * 0.38],
            [rHandle * 1.32, handleLen * 0.5],
            [0, handleLen * 0.5]
        ], 10);
        const headGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(hexPoints(rBell), bellThick, 0.009 * S, { axis: 'z', bevelSegments: 2 })
        );
        const bandGeo = makeBeveledExtrude(hexPoints(rBell * 0.72), 0.008 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const arm = makeMesh(
                `rack_cradle_arm_${tag}_${i + 1}`,
                bakeConvexEdgeHighlight(makeRoundedBox(armLen, 0.024 * S, L.cradleZ - 0.008 * S, 0.006 * S, 2, 2.5)),
                matFrame
            );
            arm.position.set(sgn * (colOuterX + (cradleX - colOuterX) * 0.5 - 0.008 * S), yTier - rHandle - 0.016 * S, 0);
            animGroup.add(arm);

            const saddle = makeMesh(`rack_cradle_saddle_${tag}_${i + 1}`, saddleGeo, matRubber);
            saddle.position.set(sgn * cradleX, yTier - rHandle + 0.002 * S, 0);
            animGroup.add(saddle);

            const cradleBolt = makeMesh(`rack_cradle_bolt_${tag}_${i + 1}`, boltGeo, matChrome);
            cradleBolt.position.set(sgn * (colOuterX + 0.002 * S), yTier - rHandle - 0.016 * S, L.cradleZ * 0.5);
            cradleBolt.rotation.x = Math.PI * 0.5;
            animGroup.add(cradleBolt);

            if (i >= tierCount - 2 && socketIdx <= 4) {
                addSocket(`slot_${socketIdx}`, animGroup, [sgn * cradleX, yTier, 0], [0, 0, 0], {
                    accepts: ['pickup', 'prop_small']
                });
                socketIdx++;
            }

            if (i < activeDumbbellTiers) {
                const dbGrp = makeGroup(`dumbbell_${tag}_${i + 1}`);
                dbGrp.position.set(sgn * cradleX, yTier, 0);

                const handleMesh = makeMesh(`dumbbell_handle_${tag}_${i + 1}`, handleGeo, matChrome);
                handleMesh.rotation.x = Math.PI * 0.5;
                dbGrp.add(handleMesh);

                for (const sz of [-1, 1]) {
                    const hTag = sz > 0 ? 'f' : 'b';
                    const headZ = sz * (handleLen * 0.5 + bellThick * 0.5 - 0.006 * S);
                    const headMesh = makeMesh(`dumbbell_head_${tag}_${i + 1}_${hTag}`, headGeo, matRubber);
                    headMesh.position.set(0, 0, headZ);
                    const bandMesh = makeMesh(`dumbbell_band_${tag}_${i + 1}_${hTag}`, bandGeo, matTrim);
                    bandMesh.position.set(0, 0, headZ + sz * (bellThick * 0.5 + 0.002 * S));
                    dbGrp.add(headMesh, bandMesh);
                }
                animGroup.add(dbGrp);
            }
        }
        handleGeo.dispose();
        headGeo.dispose();
        bandGeo.dispose();
    }

    footGeo.dispose();
    footCollarGeo.dispose();
    boltGeo.dispose();
    saddleGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.rackH + 0.008 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_rack_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}