// Asset: kettlebell_shelf | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial multi-tier gym kettlebell storage rack with bolted A-frame uprights, recessed rubber-lined trays, rear X-bracing, and sculpted color-coded cast-iron kettlebells.
// Archetype: #10 ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'kettlebell_shelf',
    name: 'Kettlebell Shelf',
    pack: 'gym_fitness',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gym_storage_rack', 'kettlebell_display', 'surface_placement'],
    sceneTags: ['kettlebell', 'shelf', 'rack', 'gym', 'fitness', 'weights', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_iron', options: ['obsidian_iron', 'studio_titanium', 'hazard_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.35, min: 1.05, max: 1.65, step: 0.15 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasKettlebells: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian 3-Tier Rack', values: { colorway: 'obsidian_iron', accentColor: '', widthSpan: 1.35, shelfTiers: 3, hasKettlebells: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Tier Rack', values: { colorway: 'studio_titanium', accentColor: '', widthSpan: 1.05, shelfTiers: 2, hasKettlebells: true, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Pro Wide 3-Tier Rack', values: { colorway: 'hazard_cobalt', accentColor: '', widthSpan: 1.65, shelfTiers: 3, hasKettlebells: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Gym Glow', values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', widthSpan: 1.35, shelfTiers: 3, hasKettlebells: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Empty Titanium Frame', values: { colorway: 'studio_titanium', accentColor: '#FF9E2C', widthSpan: 1.20, shelfTiers: 2, hasKettlebells: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['adjustable_weight_bench', 'olympic_barbell_rack', 'commercial_treadmill', 'rubber_hex_dumbbell_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_iron', 'studio_titanium', 'hazard_cobalt'], 'obsidian_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.05, 1.65, 1.35);
    const shelfTiers = clampInt(options.shelfTiers, 2, 3, 3);
    const hasKettlebells = options.hasKettlebells !== undefined ? Boolean(options.hasKettlebells) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, hasKettlebells, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_iron: { frame: '#2E343E', rubber: '#22262C', steel: '#B8C4D0', iron: '#383F48', heavy: '#C93B4B', mid: '#2F6FD6', light: '#D4A24C', glow: '#FF9E2C' },
        studio_titanium: { frame: '#525A66', rubber: '#282C33', steel: '#CFD9E3', iron: '#343B44', heavy: '#E04F5F', mid: '#3B8C5A', light: '#E6B44C', glow: '#00E5FF' },
        hazard_cobalt: { frame: '#27426B', rubber: '#20242A', steel: '#C2CDD8', iron: '#363D46', heavy: '#FF6B35', mid: '#00B4D8', light: '#F4C430', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = roleProfile.smoothness || 2.55;
    const bevelSegs = roleProfile.bevelSegments || 2;
    const rackHVal = (shelfTiers === 3 ? 1.14 : 0.80) * S;

    const L = strictLayout({
        S,
        shelfTiers,
        rackW: widthSpan * S,
        rackD: 0.56 * S,
        rackH: rackHVal,
        footH: 0.032 * S,
        sledH: 0.052 * S,
        postW: 0.064 * S,
        postD: 0.068 * S,
        shelfW: (widthSpan - 0.14) * S,
        trayH: 0.056 * S,
        trayD: 0.34 * S,
        tier0Y: 0.22 * S,
        tierStepY: 0.35 * S,
        rBolt: 0.011 * S
    });

    const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matIron = makeMat('mat_kb_iron', 'primary_surface', {
        color: pal.iron, roughness: 0.62, metalness: 0.44, hdrMetalness: 0.74, microKind: 'metal'
    });
    const matBandHeavy = makeMat('mat_kb_band_heavy', 'cloth_accent', { color: pal.heavy, roughness: 0.36, metalness: 0.08 });
    const matBandMid = makeMat('mat_kb_band_mid', 'cloth_accent', { color: pal.mid, roughness: 0.36, metalness: 0.08 });
    const matBandLight = makeMat('mat_kb_band_light', 'cloth_accent', { color: pal.light, roughness: 0.36, metalness: 0.08 });
    const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PRO KETTLEBELL RACK', w * 0.5, h * 0.34, w - 56);
        const swatches = ['#D4A24C', '#2F6FD6', '#C93B4B'];
        const labels = ['8 KG', '16 KG', '24 KG'];
        for (let i = 0; i < 3; i++) {
            const bx = w * (0.22 + i * 0.28);
            ctx.fillStyle = swatches[i];
            ctx.fillRect(bx - 56, h * 0.60, 112, 34);
            ctx.fillStyle = '#12151A';
            ctx.font = 'bold 22px sans-serif';
            ctx.fillText(labels[i], bx, h * 0.60 + 18, 100);
        }
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
        if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
        if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
        if (matByName.mat_kb_iron) matByName.mat_kb_iron.color.set(p.iron);
        if (matByName.mat_kb_band_heavy) matByName.mat_kb_band_heavy.color.set(p.heavy);
        if (matByName.mat_kb_band_mid) matByName.mat_kb_band_mid.color.set(p.mid);
        if (matByName.mat_kb_band_light) matByName.mat_kb_band_light.color.set(p.light);
        if (matByName.mat_rack_glow) {
            matByName.mat_rack_glow.color.set(g);
            setDayEmissive(matByName.mat_rack_glow, g, 0.20);
            setNightEmissive(matByName.mat_rack_glow, g, 1.45);
        }
    });

    const halfRackW = L.rackW * 0.5;
    const postX = halfRackW - L.postW * 0.5 - 0.012 * S;
    const postZ = -0.04 * S;
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);
    boltGeo.rotateZ(Math.PI * 0.5);

    const gussetPts = [
        [-0.02 * S, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.024 * S],
        [0.015 * S, 0.11 * S],
        [-0.02 * S, 0.11 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 2 }));

    // Base sleds, rubber shock feet, main uprights, rear stabilizer struts
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const sx = sgn * postX;

        const sled = markNamedPart(makeMesh(`rack_base_sled_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, L.sledH, L.rackD, 0.012 * S, bevelSegs, smooth)), matFrame));
        sled.position.set(sx, L.footH + L.sledH * 0.5 - 0.008 * S, 0);
        animGroup.add(sled);

        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const pad = makeMesh(`rack_rubber_foot_${side}_${fTag}`, makeRoundedBox(L.postW + 0.042 * S, L.footH, 0.11 * S, 0.009 * S, bevelSegs, 2.3), matRubber);
            pad.position.set(sx, L.footH * 0.5, sz * (L.rackD * 0.5 - 0.065 * S));
            animGroup.add(pad);
        }

        const uprightH = L.rackH - L.footH - L.sledH + 0.02 * S;
        const upright = markNamedPart(makeMesh(`rack_upright_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, uprightH, L.postD, 0.012 * S, bevelSegs, smooth)), matFrame));
        upright.position.set(sx, L.footH + L.sledH + uprightH * 0.5 - 0.018 * S, postZ);
        animGroup.add(upright);

        // Angled front & rear A-frame reinforcement legs connecting upright to base sled
        makeStrutBetween(
            `rack_brace_front_${side}`,
            [sx, L.footH + L.sledH * 0.7, L.rackD * 0.5 - 0.07 * S],
            [sx, L.tier0Y + 0.18 * S, postZ + L.postD * 0.3],
            0.020 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
        );
        makeStrutBetween(
            `rack_brace_rear_${side}`,
            [sx, L.footH + L.sledH * 0.7, -L.rackD * 0.5 + 0.06 * S],
            [sx, L.rackH * 0.68, postZ - L.postD * 0.3],
            0.020 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
        );

        // Outer base flange bolts
        for (const by of [L.footH + L.sledH + 0.04 * S, L.rackH - 0.05 * S]) {
            const bolt = makeMesh(`rack_bolt_${side}_${Math.round(by * 100)}`, boltGeo, matSteel);
            bolt.position.set(sx + sgn * (L.postW * 0.5 + 0.005 * S), by, postZ);
            animGroup.add(bolt);
        }
    }

    // Lower horizontal stretcher beam tying left & right sleds together
    const lowStretcher = markNamedPart(makeMesh('rack_lower_stretcher', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - L.postW * 1.1, 0.044 * S, 0.050 * S, 0.010 * S, bevelSegs, smooth)), matFrame));
    lowStretcher.position.set(0, L.footH + L.sledH * 0.55, -0.10 * S);
    animGroup.add(lowStretcher);

    // Rear X-brace tension struts + center gusset + rear spec plate (BACK 3/4 polish)
    const rearBraceZ = postZ - L.postD * 0.42;
    const braceBotY = L.footH + L.sledH + 0.08 * S;
    const braceTopY = L.rackH - 0.09 * S;
    makeStrutBetween('rack_rear_xbrace_a', [-postX, braceBotY, rearBraceZ], [postX, braceTopY, rearBraceZ], 0.014 * S, matSteel, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('rack_rear_xbrace_b', [postX, braceBotY, rearBraceZ - 0.018 * S], [-postX, braceTopY, rearBraceZ - 0.018 * S], 0.014 * S, matSteel, { parent: animGroup, embed: 0.018 * S });
    const rearCenterY = (braceBotY + braceTopY) * 0.5;
    const rearHub = markNamedPart(makeMesh('rack_rear_xbrace_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.036 * S, 0.010 * S, bevelSegs, smooth)), matFrame));
    rearHub.position.set(0, rearCenterY, rearBraceZ - 0.009 * S);
    animGroup.add(rearHub);

    const rearSpecPlate = markNamedPart(makeMesh('rack_rear_service_panel', makeRecessedPanel(L.shelfW * 0.44, 0.12 * S, 0.024 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matFrame));
    rearSpecPlate.position.set(0, L.tier0Y + 0.02 * S, rearBraceZ - 0.028 * S);
    animGroup.add(rearSpecPlate);

    // Top crossbeam, angled gym plaque header, and localized night LED strip
    const topBeam = markNamedPart(makeMesh('rack_top_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.016 * S, 0.058 * S, 0.082 * S, 0.012 * S, bevelSegs, smooth)), matFrame));
    topBeam.position.set(0, L.rackH - 0.029 * S, postZ);
    animGroup.add(topBeam);

    const plaqueW = Math.min(L.shelfW * 0.62, 0.64 * S);
    const plaqueH = 0.115 * S;
    const plaqueFrame = markNamedPart(makeMesh('rack_header_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.026 * S, 0.008 * S, bevelSegs, smooth)), matFrame));
    mountOnBounds(plaqueFrame, topBeam, '+y', 0.010 * S, [0, 0, 0.014 * S], animGroup);
    mountSurfaceDecal('rack_header_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.80], { face: '+z', surfaceOffset: 0.0045 });

    const ledStrip = markNamedPart(makeMesh('rack_led_strip', makeRoundedBox(L.shelfW * 0.72, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.4), matGlow, false));
    ledStrip.position.set(0, L.rackH - 0.062 * S, postZ + 0.036 * S);
    animGroup.add(ledStrip);

    // Shelf tiers (2 or 3) + rubber shock mats + gusset brackets + sculpted kettlebells
    const tierConfigs = [
        { name: 'heavy', matBand: matBandHeavy, rBell: 0.094 * S, countBase: 4, zShift: 0.08 * S },
        { name: 'mid', matBand: matBandMid, rBell: 0.079 * S, countBase: 5, zShift: 0.04 * S },
        { name: 'light', matBand: matBandLight, rBell: 0.066 * S, countBase: 5, zShift: 0.00 * S }
    ];

    let topShelfSurfaceY = L.tier0Y;

    for (let t = 0; t < L.shelfTiers; t++) {
        const cfg = tierConfigs[t];
        const trayY = L.tier0Y + t * L.tierStepY;
        const trayZ = postZ + cfg.zShift;

        // Recessed heavy steel tray (cavity opens +Y)
        const tray = markNamedPart(makeMesh(
            `rack_shelf_tray_${t + 1}`,
            makeRecessedPanel(L.shelfW, L.trayH, L.trayD, 0.022 * S, L.trayH * 0.58, 0.006 * S, { upAxis: '+y' }),
            matFrame
        ));
        tray.position.set(0, trayY, trayZ);
        animGroup.add(tray);

        // Thick anti-slip ribbed rubber liner inside tray recess
        const matThick = 0.016 * S;
        const rubberMat = makeMesh(
            `rack_shelf_mat_${t + 1}`,
            makeRoundedBox(L.shelfW - 0.052 * S, matThick, L.trayD - 0.052 * S, 0.005 * S, 1, 2.4),
            matRubber
        );
        const shelfSurfaceY = trayY - L.trayH * 0.5 + L.trayH * 0.42 + matThick;
        rubberMat.position.set(0, shelfSurfaceY - matThick * 0.5, trayZ);
        animGroup.add(rubberMat);
        topShelfSurfaceY = shelfSurfaceY;

        // Front brushed steel weight-trim bumper bar proud of tray face
        const frontLip = makeMesh(
            `rack_shelf_trim_${t + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW - 0.03 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matSteel
        );
        frontLip.position.set(0, trayY, trayZ + L.trayD * 0.5 + 0.005 * S);
        animGroup.add(frontLip);

        // Bolted side support gussets connecting tray underside to uprights
        for (const sgn of [-1, 1]) {
            const side = sgn > 0 ? 'l' : 'r';
            const gus = makeMesh(`rack_gusset_${t + 1}_${side}`, gussetGeo, matFrame);
            gus.position.set(sgn * (postX - L.postW * 0.5 - 0.006 * S), trayY - L.trayH * 0.48 - 0.105 * S, postZ + 0.02 * S);
            animGroup.add(gus);

            const tBolt = makeMesh(`rack_tier_bolt_${t + 1}_${side}`, boltGeo, matSteel);
            tBolt.position.set(sgn * (postX + L.postW * 0.5 + 0.005 * S), trayY, postZ);
            animGroup.add(tBolt);
        }

        addSocket(`shelf_slot_${t + 1}`, animGroup, [0, shelfSurfaceY, trayZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

        // Sculpted cast-iron kettlebells with tapered steel handles & color-coded neck bands
        if (hasKettlebells) {
            const usableW = L.shelfW - 0.09 * S;
            const rBell = cfg.rBell;
            const minPitch = rBell * 2.22;
            const kbCount = Math.max(3, Math.min(cfg.countBase + (widthSpan >= 1.55 ? 1 : 0), Math.floor(usableW / minPitch)));
            const pitch = usableW / kbCount;

            const bellH = rBell * 1.72;
            const bellGeo = makeLatheProfile([
                [0, 0],
                [rBell * 0.72, 0],
                [rBell * 0.94, bellH * 0.24],
                [rBell, bellH * 0.50],
                [rBell * 0.90, bellH * 0.78],
                [rBell * 0.62, bellH * 0.96],
                [rBell * 0.46, bellH],
                [0, bellH]
            ], 12);

            const rBand = rBell * 0.54;
            const bandGeo = makeLatheProfile([
                [0, 0],
                [rBand * 1.05, 0],
                [rBand * 1.08, 0.016 * S],
                [rBand * 0.96, 0.022 * S],
                [0, 0.022 * S]
            ], 12);

            const hSpan = rBell * 0.82;
            const hTopY = bellH + rBell * 0.96;
            const rHandle = Math.max(0.013 * S, rBell * 0.165);
            const handlePts = [
                [-hSpan * 0.68, bellH * 0.82, 0],
                [-hSpan * 0.96, bellH + rBell * 0.42, 0],
                [-hSpan * 0.76, hTopY, 0],
                [0, hTopY + rBell * 0.06, 0],
                [hSpan * 0.76, hTopY, 0],
                [hSpan * 0.96, bellH + rBell * 0.42, 0],
                [hSpan * 0.68, bellH * 0.82, 0]
            ];
            const handleRadii = [rHandle * 1.15, rHandle * 1.02, rHandle, rHandle * 1.04, rHandle, rHandle * 1.02, rHandle * 1.15];
            const handleGeo = makeTaperedTube(handlePts, handleRadii, 10, 8, { normalHint: [0, 0, 1] });

            for (let k = 0; k < kbCount; k++) {
                const kx = -usableW * 0.5 + pitch * (k + 0.5);
                const kz = trayZ + (rand() - 0.5) * 0.014 * S;
                const yaw = (rand() - 0.5) * 0.20;
                const kbGroup = new THREE.Group();
                kbGroup.name = `kettlebell_${cfg.name}_${k + 1}`;
                kbGroup.position.set(kx, shelfSurfaceY - 0.004 * S, kz);
                kbGroup.rotation.y = yaw;

                const bellMesh = makeMesh(`kb_bell_${t + 1}_${k + 1}`, bellGeo, matIron);
                const bandMesh = makeMesh(`kb_band_${t + 1}_${k + 1}`, bandGeo, cfg.matBand);
                bandMesh.position.y = bellH - 0.014 * S;
                const handleMesh = makeMesh(`kb_handle_${t + 1}_${k + 1}`, handleGeo, matSteel);
                kbGroup.add(bellMesh, bandMesh, handleMesh);
                animGroup.add(kbGroup);
            }
            bellGeo.dispose();
            bandGeo.dispose();
            handleGeo.dispose();
        }
    }

    boltGeo.dispose();
    gussetGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, topShelfSurfaceY, postZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.rackH, postZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_kettlebell_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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