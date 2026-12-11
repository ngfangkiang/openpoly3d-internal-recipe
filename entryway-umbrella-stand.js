// Asset: entryway_umbrella_stand | Pack: interior | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'entryway_umbrella_stand',
    name: 'Entryway Umbrella Stand',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_stand', 'openable_drawer', 'entryway_fixture'],
    sceneTags: ['umbrella_stand', 'entryway', 'foyer', 'furniture', 'interior', 'wood', 'brass', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'nordic_oak', 'sage_lacquer'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.36, min: 0.30, max: 0.44, step: 0.02 },
        umbrellaCount: { type: 'integer', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Foyer Stand', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 0.36, umbrellaCount: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Empty Rack', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.30, umbrellaCount: 0, openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Full Family Entry', values: { colorway: 'sage_lacquer', accentColor: '', widthSpan: 0.44, umbrellaCount: 3, openAmount: 0.75, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Rainy Night Foyer', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 0.38, umbrellaCount: 2, openAmount: 0.30, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Nordic Solo Stand', values: { colorway: 'nordic_oak', accentColor: '#00E5FF', widthSpan: 0.42, umbrellaCount: 1, openAmount: 0.40, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['entryway_coat_rack', 'foyer_shoe_bench', 'hallway_console_table', 'woven_door_mat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'nordic_oak', 'sage_lacquer'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.30, 0.44, 0.36);
    const umbrellaCount = clampInt(options.umbrellaCount, 0, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, umbrellaCount, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7A4F2B', woodDark: '#5B391E', trim: '#D4A24C', tray: '#3D444E', fabricA: '#C93B4B', fabricB: '#2F6FD6', glow: '#FF9E2C' },
        nordic_oak: { wood: '#CFA97E', woodDark: '#9C764D', trim: '#B8C4D0', tray: '#4F5763', fabricA: '#3B8C5A', fabricB: '#E2A03F', glow: '#FFF2A6' },
        sage_lacquer: { wood: '#4D6B5D', woodDark: '#364D43', trim: '#D4A24C', tray: '#343B44', fabricA: '#E06D53', fabricB: '#3B6E8C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const standW = widthSpan * S;
    const standD = 0.26 * S;
    const standH = 0.60 * S;
    const footH = 0.052 * S;
    const baseBotT = 0.022 * S;
    const bayH = 0.056 * S;
    const baseCollarT = 0.024 * S;
    const baseTopY = footH + baseBotT + bayH + baseCollarT;
    const railT = 0.028 * S;
    const rimH = 0.036 * S;
    const L = strictLayout({
        S,
        standW,
        standD,
        standH,
        footH,
        baseBotT,
        bayH,
        baseCollarT,
        baseTopY,
        railT,
        rimH,
        postH: standH - baseTopY - rimH + 0.020 * S,
        rPost: 0.017 * S,
        rFoot: 0.020 * S,
        cheekW: 0.034 * S,
        trayW: standW - 0.084 * S,
        trayH: bayH - 0.010 * S,
        trayD: standD - 0.052 * S,
        trayStroke: 0.14 * S,
        plaqueW: Math.min(0.14 * S, standW * 0.42),
        plaqueH: 0.026 * S,
        rHook: 0.005 * S
    });

    const sm = roleProfile.smoothness || 2.45;
    const matWood = makeMat('mat_stand_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matTrim = makeMat('mat_stand_brass', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTray = makeMat('mat_stand_tray', 'metal_hardware', { color: pal.tray, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84 });
    const matFabricA = makeMat('mat_umbrella_fabric_a', 'cloth_accent', { color: pal.fabricA, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matFabricB = makeMat('mat_umbrella_fabric_b', 'cloth_accent', { color: pal.fabricB, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlassCanopy = makeMat('mat_umbrella_clear', 'glass_clear', {
        color: '#DDF3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.54, depthWrite: false, side: THREE.FrontSide
    });
    const matWater = makeMat('mat_drip_puddle', 'glass_clear', { color: '#78B9D6', roughness: 0.08, metalness: 0.16 });
    const matGlow = makeMat('mat_foyer_sensor_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3E2B14';
        ctx.lineWidth = Math.max(4, h * 0.06);
        ctx.strokeRect(w * 0.04, h * 0.10, w * 0.92, h * 0.80);
        ctx.fillStyle = '#3E2B14';
        ctx.font = `bold ${Math.round(h * 0.44)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FOYER · 1924', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 64, roughness: 0.32, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.trim);
        if (matByName.mat_stand_tray) matByName.mat_stand_tray.color.set(p.tray);
        if (matByName.mat_umbrella_fabric_a) matByName.mat_umbrella_fabric_a.color.set(p.fabricA);
        if (matByName.mat_umbrella_fabric_b) matByName.mat_umbrella_fabric_b.color.set(p.fabricB);
        if (matByName.mat_foyer_sensor_glow) {
            matByName.mat_foyer_sensor_glow.color.set(g);
            setDayEmissive(matByName.mat_foyer_sensor_glow, g, 0.15);
            setNightEmissive(matByName.mat_foyer_sensor_glow, g, 1.45);
        }
    });

    // 1. Turned Feet + Brass Ferrules
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.72, 0], [L.rFoot * 0.86, L.footH * 0.35],
        [L.rFoot, L.footH * 0.85], [L.rFoot * 0.95, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.76, 0], [L.rFoot * 0.90, L.footH * 0.38], [0, L.footH * 0.38]
    ], 12);
    const postX = L.standW * 0.5 - 0.036 * S;
    const postZ = L.standD * 0.5 - 0.036 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * postX, fz = sz * postZ;
            const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`stand_ferrule_${tag}`, ferruleGeo, matTrim);
            fer.position.set(fx, 0, fz);
            animGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    // 2. Plinth Base with Open Front Cavity for Pull-Out Drip Tray
    const botDeckY = L.footH + L.baseBotT * 0.5;
    const botDeck = markNamedPart(makeMesh('stand_base_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.012 * S, L.baseBotT, L.standD + 0.012 * S, 0.008 * S, 2, sm)), matWoodDark));
    botDeck.position.set(0, botDeckY, 0);
    animGroup.add(botDeck);

    const bayCenterY = L.footH + L.baseBotT + L.bayH * 0.5;
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`stand_base_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.cheekW, L.bayH + 0.008 * S, L.standD - 0.008 * S, 0.006 * S, 1, sm), matWood);
        cheek.position.set(sgn * (L.standW * 0.5 - L.cheekW * 0.5), bayCenterY, 0);
        animGroup.add(cheek);
    }
    const baseRear = makeMesh('stand_base_rear', makeRoundedBox(L.standW - L.cheekW * 2 + 0.008 * S, L.bayH + 0.008 * S, 0.024 * S, 0.005 * S, 1, sm), matWood);
    baseRear.position.set(0, bayCenterY, -L.standD * 0.5 + 0.016 * S);
    animGroup.add(baseRear);

    const collarY = L.baseTopY - L.baseCollarT * 0.5;
    const collarBarF = makeMesh('stand_base_collar_f', makeRoundedBox(L.standW, L.baseCollarT, 0.026 * S, 0.006 * S, 2, sm), matWood);
    collarBarF.position.set(0, collarY, L.standD * 0.5 - 0.013 * S);
    const collarBarB = makeMesh('stand_base_collar_b', makeRoundedBox(L.standW, L.baseCollarT, 0.026 * S, 0.006 * S, 2, sm), matWood);
    collarBarB.position.set(0, collarY, -L.standD * 0.5 + 0.013 * S);
    for (const sgn of [-1, 1]) {
        const collarSide = makeMesh(`stand_base_collar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.026 * S, L.baseCollarT - 0.006 * S, L.standD - 0.048 * S, 0.005 * S, 1, sm), matWood);
        collarSide.position.set(sgn * (L.standW * 0.5 - 0.013 * S), collarY, 0);
        animGroup.add(collarSide);
    }
    animGroup.add(collarBarF, collarBarB);

    // Subtle Under-Plinth Entryway Motion-Sensor Night Strip
    const sensorStrip = markNamedPart(makeMesh('stand_night_sensor_strip', makeRoundedBox(L.standW * 0.42, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false));
    sensorStrip.position.set(0, L.footH - 0.002 * S, L.standD * 0.5 - 0.012 * S);
    animGroup.add(sensorStrip);

    // 3. Prismatic Pull-Out Drip Tray (`drawer_drip_pivot`)
    const dripPivot = markNamedPart(mountPivotAtLocal('drawer_drip_pivot', animGroup, [0, bayCenterY, L.standD * 0.5 - 0.006 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const dripOff = makeOffsetGroup(dripPivot, 'drawer_drip_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh('drip_tray_basin', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' }), matTray));
    trayBox.position.set(0, 0, -L.trayD * 0.5 - 0.008 * S);
    const trayFront = makeMesh('drip_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.008 * S, L.trayH + 0.004 * S, 0.016 * S, 0.005 * S, 2, sm)), matWoodDark);
    trayFront.position.set(0, 0, -0.002 * S);
    const pullBar = makeMesh('drip_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.6)), matTrim);
    pullBar.position.set(0, 0, 0.018 * S);
    dripOff.add(trayBox, trayFront, pullBar);

    for (const sgn of [-1, 1]) {
        const postPull = makeMesh(`drip_pull_standoff_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.016 * S, 8), matTrim);
        postPull.rotation.x = Math.PI * 0.5;
        postPull.position.set(sgn * 0.032 * S, 0, 0.010 * S);
        dripOff.add(postPull);
    }

    if (umbrellaCount > 0 || nightMode) {
        const puddle = makeMesh('drip_tray_puddle', makeRoundedBox(L.trayW * 0.76, 0.005 * S, L.trayD * 0.70, 0.002 * S, 1, 2.5), matWater, false);
        puddle.position.set(0, -L.trayH * 0.18, -L.trayD * 0.5 - 0.008 * S);
        dripOff.add(puddle);
    }

    // 4. Four Corner Stanchion Posts + Mid Brass Collars
    const postGeo = makeLatheProfile([
        [0, 0], [L.rPost, 0], [L.rPost * 0.88, L.postH * 0.18],
        [L.rPost * 0.94, L.postH * 0.50], [L.rPost * 0.86, L.postH * 0.84],
        [L.rPost, L.postH], [0, L.postH]
    ], 12);
    const ringGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.18, 0], [L.rPost * 1.24, 0.012 * S], [L.rPost * 1.18, 0.024 * S], [0, 0.024 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * postX, pz = sz * postZ;
            const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
            post.position.set(px, L.baseTopY - 0.010 * S, pz);
            const ring = makeMesh(`stand_post_ring_${tag}`, ringGeo, matTrim);
            ring.position.set(px, L.baseTopY + L.postH * 0.48, pz);
            animGroup.add(post, ring);
        }
    }
    postGeo.dispose();
    ringGeo.dispose();

    // 5. Rear Decorative Recessed Gallery Panel + Side Slats + Front Brass Guard Bar
    const rearPanelH = L.postH - 0.05 * S;
    const rearPanel = markNamedPart(makeMesh('stand_rear_gallery_panel', makeRecessedPanel(L.standW - 0.08 * S, rearPanelH, 0.020 * S, 0.022 * S, 0.009 * S, 0.004 * S), matWood));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.baseTopY + L.postH * 0.50, -postZ);
    animGroup.add(rearPanel);

    const slatHeights = [0.28, 0.52, 0.76];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < slatHeights.length; i++) {
            const sy = L.baseTopY + L.postH * slatHeights[i];
            const slat = makeMesh(`stand_side_slat_${tag}_${i + 1}`, makeRoundedBox(0.014 * S, 0.022 * S, postZ * 2 - 0.010 * S, 0.004 * S, 1, sm), matWoodDark);
            slat.position.set(sgn * postX, sy, 0);
            animGroup.add(slat);
        }
    }

    makeStrutBetween('stand_front_brass_rail', [-postX, L.baseTopY + L.postH * 0.48, postZ], [postX, L.baseTopY + L.postH * 0.48, postZ], 0.008 * S, matTrim, { parent: animGroup, embed: 0.012 * S });

    // 6. Upper Sculpted Rim Frame + Non-Z-Fighting Cross Dividers + Front Plaque
    const rimY = L.standH - L.rimH * 0.5;
    const rimFront = markNamedPart(makeMesh('stand_rim_front', bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.008 * S, L.rimH, L.railT, 0.008 * S, 2, sm)), matWood));
    rimFront.position.set(0, rimY, L.standD * 0.5 - L.railT * 0.5);
    const rimBack = makeMesh('stand_rim_back', bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.008 * S, L.rimH, L.railT, 0.008 * S, 2, sm)), matWood);
    rimBack.position.set(0, rimY, -L.standD * 0.5 + L.railT * 0.5);
    animGroup.add(rimFront, rimBack);

    for (const sgn of [-1, 1]) {
        const rimSide = makeMesh(`stand_rim_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(L.railT, L.rimH - 0.006 * S, L.standD - L.railT * 2 + 0.008 * S, 0.006 * S, 2, sm), matWood);
        rimSide.position.set(sgn * (L.standW * 0.5 - L.railT * 0.5), rimY, 0);
        animGroup.add(rimSide);
    }

    // Internal brass divider rods (offset vertically by 0.008*S to prevent coplanar Z-fighting)
    const divSpanX = L.standW - L.railT * 1.6;
    const divSpanZ = L.standD - L.railT * 1.6;
    const divLong = makeMesh('stand_divider_x', makeRoundedBox(divSpanX, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.5), matTrim);
    divLong.position.set(0, rimY - 0.004 * S, 0);
    animGroup.add(divLong);

    const divOffsetX = L.standW * 0.16;
    for (const sgn of [-1, 1]) {
        const divCross = makeMesh(`stand_divider_z_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, 0.010 * S, divSpanZ, 0.004 * S, 1, 2.5), matTrim);
        divCross.position.set(sgn * divOffsetX, rimY + 0.006 * S, 0);
        animGroup.add(divCross);
    }

    // Front Brass Emblem Plaque + Decal
    const plaqueMesh = markNamedPart(makeMesh('stand_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.008 * S, 0.003 * S, 1, 2.5)), matTrim));
    mountOnBounds(plaqueMesh, rimFront, '+z', 0.002 * S);
    mountSurfaceDecal('stand_plaque_decal', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.88, L.plaqueH * 0.80], { face: '+z', surfaceOffset: 0.0045 });

    // 7. Side Brass Hooks for Compact Folding Umbrellas (Left +X Rail)
    const hookRailX = L.standW * 0.5 + 0.008 * S;
    const hookRailY = rimY - 0.004 * S;
    const hookBar = makeMesh('stand_side_hook_bar', makeRoundedBox(0.010 * S, 0.016 * S, L.standD * 0.58, 0.004 * S, 1, 2.5), matTrim);
    hookBar.position.set(hookRailX, hookRailY, 0);
    animGroup.add(hookBar);

    for (const sz of [-1, 1]) {
        const hz = sz * L.standD * 0.18;
        const hookGeo = makeTaperedTube([
            [0, 0, 0], [0.022 * S, -0.004 * S, 0], [0.032 * S, -0.020 * S, 0], [0.024 * S, -0.030 * S, 0], [0.016 * S, -0.022 * S, 0]
        ], L.rHook, 12, 8);
        const hook = makeMesh(`stand_side_hook_${sz > 0 ? 'f' : 'b'}`, hookGeo, matTrim);
        hook.position.set(hookRailX + 0.002 * S, hookRailY - 0.002 * S, hz);
        animGroup.add(hook);
    }

    // 8. Stored Rolled Umbrellas (0..3 via `umbrellaCount`)
    const buildRolledUmbrella = (idx, basePos, tiltRot, canopyMat, handleStyle) => {
        const uGrp = new THREE.Group();
        uGrp.name = `umbrella_${idx}_group`;
        uGrp.position.set(basePos[0], basePos[1], basePos[2]);
        uGrp.rotation.set(tiltRot[0], tiltRot[1], tiltRot[2]);

        const tipH = 0.055 * S;
        const bodyH = 0.56 * S;
        const shaftTopY = tipH + bodyH + 0.14 * S;
        const rTip = 0.006 * S;
        const rCanopy = 0.028 * S;
        const rShaft = 0.007 * S;

        const tipGeo = makeLatheProfile([[0, 0], [rTip * 0.5, 0.008 * S], [rTip, tipH], [0, tipH]], 8);
        const tip = makeMesh(`umbrella_${idx}_tip`, tipGeo, matTrim);

        const canopyGeo = makeLatheProfile([
            [0, tipH - 0.006 * S], [rTip * 1.15, tipH], [rCanopy * 0.68, tipH + bodyH * 0.25],
            [rCanopy, tipH + bodyH * 0.62], [rCanopy * 0.88, tipH + bodyH * 0.88],
            [rShaft * 1.35, tipH + bodyH], [0, tipH + bodyH]
        ], 14);
        const canopy = markNamedPart(makeMesh(`umbrella_${idx}_canopy`, canopyGeo, canopyMat));

        const strapGeo = makeLatheProfile([
            [0, tipH + bodyH * 0.54], [rCanopy * 1.04, tipH + bodyH * 0.54],
            [rCanopy * 1.06, tipH + bodyH * 0.60], [rCanopy * 1.04, tipH + bodyH * 0.64], [0, tipH + bodyH * 0.64]
        ], 12);
        const strap = makeMesh(`umbrella_${idx}_strap`, strapGeo, matTrim);

        const shaftGeo = makeLatheProfile([[0, tipH + bodyH - 0.010 * S], [rShaft, tipH + bodyH - 0.010 * S], [rShaft, shaftTopY], [0, shaftTopY]], 8);
        const shaft = makeMesh(`umbrella_${idx}_shaft`, shaftGeo, matWoodDark);

        uGrp.add(tip, canopy, strap, shaft);
        tipGeo.dispose();
        canopyGeo.dispose();
        strapGeo.dispose();
        shaftGeo.dispose();

        if (handleStyle === 'crook') {
            const rCrook = 0.011 * S;
            const crookGeo = makeTaperedTube([
                [0, shaftTopY - 0.008 * S, 0],
                [0, shaftTopY + 0.055 * S, 0],
                [0.014 * S, shaftTopY + 0.092 * S, 0],
                [0.048 * S, shaftTopY + 0.098 * S, 0],
                [0.070 * S, shaftTopY + 0.072 * S, 0],
                [0.068 * S, shaftTopY + 0.038 * S, 0]
            ], rCrook, 16, 10);
            const crook = makeMesh(`umbrella_${idx}_handle`, crookGeo, matWood);
            uGrp.add(crook);
        } else {
            const knobGeo = makeLatheProfile([
                [0, shaftTopY - 0.008 * S], [rShaft * 1.4, shaftTopY],
                [0.016 * S, shaftTopY + 0.045 * S], [0.022 * S, shaftTopY + 0.072 * S],
                [0.016 * S, shaftTopY + 0.092 * S], [0, shaftTopY + 0.096 * S]
            ], 12);
            const knob = makeMesh(`umbrella_${idx}_handle`, knobGeo, matWood);
            uGrp.add(knob);
            knobGeo.dispose();
        }
        animGroup.add(uGrp);
    };

    const trayFloorY = L.footH + L.baseBotT + 0.012 * S;
    if (umbrellaCount >= 1) {
        buildRolledUmbrella(1, [-L.standW * 0.24, trayFloorY, 0.032 * S], [0.06, 0.35, -0.07], matFabricA, 'crook');
    }
    if (umbrellaCount >= 2) {
        buildRolledUmbrella(2, [L.standW * 0.22, trayFloorY, -0.026 * S], [-0.07, -0.55, 0.06], matFabricB, 'knob');
    }
    if (umbrellaCount >= 3) {
        buildRolledUmbrella(3, [0.012 * S, trayFloorY, 0.020 * S], [0.05, 1.15, 0.04], matGlassCanopy, 'crook');
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('tabletop_center', animGroup, [0, L.standH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', dripOff, [0, -0.005 * S, -L.trayD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.standW * 0.24, L.standH - 0.02 * S, 0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('slot_2', animGroup, [L.standW * 0.24, L.standH - 0.02 * S, -0.03 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });
    addSocket('slot_3', animGroup, [0, L.standH - 0.02 * S, 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_stand_body', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}