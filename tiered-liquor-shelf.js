// Asset: tiered_liquor_shelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Illuminated back-bar tiered liquor display shelf with lower credenza, articulated doors & bar-tools drawer.

export const meta = {
    id: 'tiered_liquor_shelf',
    name: 'Tiered Liquor Shelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bar_display', 'openable_cabinet', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bar', 'liquor', 'shelf', 'cabinet', 'furniture', 'interior', 'hospitality', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mahogany_brass', options: ['mahogany_brass', 'speakeasy_ebony', 'warm_oak_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.44, min: 1.16, max: 1.72, step: 0.14 },
        shelfTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mahogany Reserve Bar', values: { colorway: 'mahogany_brass', accentColor: '', widthSpan: 1.44, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bistro Riser', values: { colorway: 'warm_oak_copper', accentColor: '', widthSpan: 1.16, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Speakeasy Open', values: { colorway: 'speakeasy_ebony', accentColor: '', widthSpan: 1.72, shelfTiers: 4, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Glow', values: { colorway: 'mahogany_brass', accentColor: '#FF9E2C', widthSpan: 1.52, shelfTiers: 3, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Neon Lounge', values: { colorway: 'speakeasy_ebony', accentColor: '#00E5FF', widthSpan: 1.30, shelfTiers: 4, openAmount: 0.20, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['vintage_bar_stool', 'brass_cocktail_shaker_set', 'wooden_bar_counter', 'speakeasy_pendant_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_brass', 'speakeasy_ebony', 'warm_oak_copper'], 'mahogany_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.16, 1.72, 1.44);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mahogany_brass: { wood: '#6E3B26', woodDark: '#4D2618', metal: '#D4A24C', iron: '#353B45', slate: '#3B4048', mirror: '#7EAAC4', glow: '#FF9E2C' },
        speakeasy_ebony: { wood: '#2F333B', woodDark: '#1F2329', metal: '#C9B27C', iron: '#252930', slate: '#4B525E', mirror: '#6E9DB8', glow: '#00E5FF' },
        warm_oak_copper: { wood: '#9C6B3F', woodDark: '#734B29', metal: '#C87D55', iron: '#3E444E', slate: '#4F555E', mirror: '#8CC4D6', glow: '#FFB85C' }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabD = 0.58 * S;
    const footH = 0.09 * S;
    const plinthH = 0.07 * S;
    const bayH = 0.48 * S;
    const drawerBandH = 0.145 * S;
    const topThick = 0.052 * S;
    const counterY = footH + plinthH + bayH + drawerBandH + topThick;
    const tierStepH = 0.135 * S;
    const tierStepD = 0.098 * S;
    const backThick = 0.052 * S;
    const riserTotalH = shelfTiers * tierStepH;
    const backPanelH = riserTotalH + 0.34 * S;
    const crownH = 0.072 * S;
    const crownTopY = counterY + backPanelH + crownH;

    const L = strictLayout({
        S, shelfTiers, cabW, cabD, footH, plinthH, bayH, drawerBandH, topThick, counterY,
        frameBorder: 0.055 * S,
        drawerW: cabW * 0.46,
        drawerH: drawerBandH - 0.026 * S,
        drawerD: cabD - 0.10 * S,
        drawerStroke: 0.28 * S,
        tierStepH, tierStepD, backThick, riserTotalH, backPanelH, crownH, crownTopY,
        smooth: roleProfile.smoothness || 2.4
    });

    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
    const matWoodDark = makeMat('mat_shelf_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.78, metalness: 0.02 });
    const matBrass = makeMat('mat_shelf_brass', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_shelf_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matSlate = makeMat('mat_shelf_slate', 'stone_mineral', { color: pal.slate, roughness: 0.86, metalness: 0.02 });
    const matCork = makeMat('mat_bottle_cork', 'wood_natural', { color: '#C69F73', roughness: 0.88, metalness: 0.0, microKind: 'cork' });
    const matMirror = makeMat('mat_shelf_mirror', 'glass_clear', {
        color: pal.mirror, roughness: 0.09, metalness: 0.38, hdrMetalness: 0.72,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matBottleAmber = makeMat('mat_bottle_amber', 'glass_clear', { color: '#B8621B', roughness: 0.11, metalness: 0.14 });
    const matBottleEmerald = makeMat('mat_bottle_emerald', 'glass_clear', { color: '#246B48', roughness: 0.10, metalness: 0.14 });
    const matBottleRuby = makeMat('mat_bottle_ruby', 'glass_clear', { color: '#8C2332', roughness: 0.12, metalness: 0.14 });
    const matBottleCrystal = makeMat('mat_bottle_crystal', 'glass_clear', { color: '#D2E8F2', roughness: 0.09, metalness: 0.18 });
    const matLabelCream = makeMat('mat_bottle_label', 'secondary_trim', { color: '#F5E9D3', roughness: 0.78, metalness: 0.02 });
    const matGlow = makeMat('mat_shelf_led_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const plaqueMat = makeCanvasDecal('mat_shelf_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A1D15';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.lineWidth = 2;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = '#F2D08B';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RESERVE SPIRITS', w * 0.5, h * 0.44, w - 72);
        ctx.fillStyle = '#C9A461';
        ctx.font = '600 20px Georgia, serif';
        ctx.fillText('EST. 1928  •  CELLAR NO. 08', w * 0.5, h * 0.76, w - 96);
    }, { width: 512, height: 128, transparent: false, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_wood_dark) matByName.mat_shelf_wood_dark.color.set(p.woodDark);
        if (matByName.mat_shelf_brass) matByName.mat_shelf_brass.color.set(p.metal);
        if (matByName.mat_shelf_iron) matByName.mat_shelf_iron.color.set(p.iron);
        if (matByName.mat_shelf_slate) matByName.mat_shelf_slate.color.set(p.slate);
        if (matByName.mat_shelf_mirror) matByName.mat_shelf_mirror.color.set(p.mirror);
        if (matByName.mat_shelf_led_glow) {
            matByName.mat_shelf_led_glow.color.set(g);
            setDayEmissive(matByName.mat_shelf_led_glow, g, 0.22);
            setNightEmissive(matByName.mat_shelf_led_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('cabinet_base_group');
    animGroup.add(baseGroup);

    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.022 * S],
        [0.036 * S, 0.058 * S], [0.042 * S, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.030 * S, 0.032 * S], [0, 0.032 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.cabW * 0.5 - 0.075 * S);
            const fz = sz * (L.cabD * 0.5 - 0.075 * S);
            const foot = markNamedPart(makeMesh(`shelf_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const fer = makeMesh(`shelf_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(fx, 0, fz);
            baseGroup.add(foot, fer);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthMesh = markNamedPart(makeMesh('shelf_plinth_base', makeRoundedBox(L.cabW - 0.02 * S, L.plinthH + 0.01 * S, L.cabD - 0.02 * S, 0.012 * S, 2, L.smooth), matWoodDark));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    baseGroup.add(plinthMesh);

    const bayCenterY = L.footH + L.plinthH + L.bayH * 0.5;
    const carcassMesh = markNamedPart(makeMesh(
        'shelf_cabinet_carcass',
        makeRecessedPanel(L.cabW, L.bayH, L.cabD, L.frameBorder, L.cabD - 0.055 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    carcassMesh.position.set(0, bayCenterY, 0);
    baseGroup.add(carcassMesh);

    const innerShelf = makeMesh('shelf_inner_divider', makeRoundedBox(L.cabW - L.frameBorder * 2.1, 0.024 * S, L.cabD - 0.11 * S, 0.005 * S, 1, 2.5), matWoodDark);
    innerShelf.position.set(0, bayCenterY - 0.02 * S, -0.02 * S);
    baseGroup.add(innerShelf);

    const reserveBottleGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.11 * S], [0.024 * S, 0.145 * S],
        [0.014 * S, 0.155 * S], [0.014 * S, 0.205 * S], [0.017 * S, 0.212 * S], [0, 0.212 * S]
    ], 10);
    for (const [idx, bx] of [-0.22 * S, -0.09 * S, 0.14 * S].entries()) {
        const resBot = makeMesh(`shelf_reserve_bottle_${idx + 1}`, reserveBottleGeo, idx === 1 ? matBottleEmerald : matBottleAmber);
        resBot.position.set(bx, bayCenterY - 0.008 * S, -0.05 * S);
        baseGroup.add(resBot);
    }
    reserveBottleGeo.dispose();

    const drawerBandY = L.footH + L.plinthH + L.bayH + L.drawerBandH * 0.5;
    const drawerHousing = markNamedPart(makeMesh(
        'shelf_drawer_housing',
        makeRecessedPanel(L.cabW - 0.008 * S, L.drawerBandH, L.cabD - 0.008 * S, L.frameBorder, L.cabD - 0.08 * S, 0.007 * S, { upAxis: '+z' }),
        matWood
    ));
    drawerHousing.position.set(0, drawerBandY, 0);
    baseGroup.add(drawerHousing);

    for (const sgn of [-1, 1]) {
        const sideW = (L.cabW - L.drawerW) * 0.5 - L.frameBorder * 1.15;
        if (sideW > 0.04 * S) {
            const sideFiller = makeMesh(
                `shelf_apron_panel_${sgn > 0 ? 'l' : 'r'}`,
                makeRecessedPanel(sideW, L.drawerBandH - 0.024 * S, 0.032 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' }),
                matWoodDark
            );
            sideFiller.position.set(sgn * (L.drawerW * 0.5 + sideW * 0.5 + 0.008 * S), drawerBandY, L.cabD * 0.5 - 0.022 * S);
            baseGroup.add(sideFiller);
        }
    }

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tools_pivot', animGroup, [0, drawerBandY, L.cabD * 0.5 - 0.022 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tools_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'shelf_drawer_box',
        makeRecessedPanel(L.drawerW - 0.012 * S, L.drawerH - 0.012 * S, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, -0.002 * S, -L.drawerD * 0.5);
    const drawerFront = makeMesh('shelf_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.006 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('shelf_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, 0.026 * S);
    const jiggerGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.010 * S, 0.036 * S], [0.026 * S, 0.078 * S], [0, 0.078 * S]], 10);
    const jigger = makeMesh('shelf_bar_jigger', jiggerGeo, matBrass);
    jigger.position.set(-0.08 * S, -L.drawerH * 0.18, -L.drawerD * 0.34);
    jigger.rotation.z = Math.PI * 0.5;
    drawerOff.add(drawerBox, drawerFront, drawerPull, jigger);
    jiggerGeo.dispose();

    const innerOpenW = L.cabW - L.frameBorder * 2.08;
    const doorW = innerOpenW * 0.5 - 0.005 * S;
    const doorH = L.bayH - L.frameBorder * 1.92;
    const doorThick = 0.028 * S;
    const doorHingeZ = L.cabD * 0.5 - 0.010 * S;
    const maxDoorRad = 1.48;

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (innerOpenW * 0.5 + 0.004 * S);
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, bayCenterY, doorHingeZ], {
            role: `cabinet_door_${tag}`, kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 100] } : { y: [-100, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, sgn * openAmount * maxDoorRad, 0] });
        const doorPanel = markNamedPart(makeMesh(
            `shelf_door_panel_${tag}`,
            makeRecessedPanel(doorW, doorH, doorThick, 0.042 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }),
            matWood
        ));
        doorPanel.position.set(-sgn * (doorW * 0.5), 0, doorThick * 0.5);
        const doorPull = makeMesh(`shelf_door_pull_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matBrass);
        doorPull.position.set(-sgn * (doorW - 0.036 * S), 0.04 * S, doorThick + 0.012 * S);
        for (const hy of [-doorH * 0.34, doorH * 0.34]) {
            const hingeBarrel = makeMesh(`shelf_door_hinge_${tag}_${hy > 0 ? 't' : 'b'}`, makeRoundedBox(0.016 * S, 0.042 * S, 0.018 * S, 0.004 * S, 1, 2.5), matIron);
            hingeBarrel.position.set(-sgn * 0.006 * S, hy, 0.008 * S);
            doorOff.add(hingeBarrel);
        }
        doorOff.add(doorPanel, doorPull);
    }

    const counterMesh = markNamedPart(makeMesh(
        'shelf_countertop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.topThick, L.cabD + 0.044 * S, 0.016 * S, 2, L.smooth)),
        matWood
    ));
    counterMesh.position.set(0, L.counterY - L.topThick * 0.5, 0);
    baseGroup.add(counterMesh);

    const slateInlay = makeMesh('shelf_serving_slate', makeRoundedBox(L.cabW - 0.10 * S, 0.010 * S, 0.12 * S, 0.004 * S, 1, 2.6), matSlate);
    slateInlay.position.set(0, L.counterY + 0.003 * S, L.cabD * 0.5 - 0.075 * S);
    baseGroup.add(slateInlay);

    const backRearZ = -L.cabD * 0.5 + 0.006 * S;
    const rearWainscot = markNamedPart(makeMesh(
        'shelf_rear_service_panel',
        makeRecessedPanel(L.cabW - 0.08 * S, L.bayH + L.drawerBandH - 0.06 * S, 0.028 * S, 0.045 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    rearWainscot.position.set(0, L.footH + L.plinthH + (L.bayH + L.drawerBandH) * 0.5, backRearZ - 0.008 * S);
    const rearCableConduit = makeMesh('shelf_rear_led_conduit', makeRoundedBox(0.055 * S, L.bayH + L.backPanelH * 0.65, 0.030 * S, 0.008 * S, 1, 2.5), matIron);
    rearCableConduit.position.set(L.cabW * 0.34, L.counterY + 0.06 * S, backRearZ - 0.018 * S);
    baseGroup.add(rearWainscot, rearCableConduit);

    const upperGroup = makeGroup('tiered_riser_group');
    animGroup.add(upperGroup);

    const backCenterZ = -L.cabD * 0.5 + L.backThick * 0.5 + 0.012 * S;
    const backFrame = markNamedPart(makeMesh(
        'shelf_backboard_frame',
        makeRecessedPanel(L.cabW - 0.012 * S, L.backPanelH, L.backThick, 0.068 * S, 0.026 * S, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    backFrame.position.set(0, L.counterY + L.backPanelH * 0.5 - 0.008 * S, backCenterZ);
    upperGroup.add(backFrame);

    const mirrorGlass = markNamedPart(makeMesh(
        'shelf_back_mirror',
        makeRoundedBox(L.cabW - 0.148 * S, L.backPanelH - 0.148 * S, 0.010 * S, 0.004 * S, 1, 2.5),
        matMirror, false
    ));
    mirrorGlass.position.set(0, L.counterY + L.backPanelH * 0.5 - 0.008 * S, backCenterZ + 0.006 * S);
    upperGroup.add(mirrorGlass);

    for (const sgn of [-1, 1]) {
        const pilaster = makeMesh(
            `shelf_pilaster_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, L.backPanelH + 0.012 * S, L.backThick + 0.026 * S, 0.012 * S, 2, L.smooth)),
            matWoodDark
        );
        pilaster.position.set(sgn * (L.cabW * 0.5 - 0.038 * S), L.counterY + L.backPanelH * 0.5 - 0.006 * S, backCenterZ + 0.008 * S);
        upperGroup.add(pilaster);
    }

    const crownCornice = markNamedPart(makeMesh(
        'shelf_crown_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, L.crownH, L.backThick + 0.095 * S, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    crownCornice.position.set(0, L.counterY + L.backPanelH + L.crownH * 0.5 - 0.012 * S, backCenterZ + 0.032 * S);
    upperGroup.add(crownCornice);

    const plaqueFrame = markNamedPart(makeMesh(
        'shelf_brass_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.092 * S, 0.018 * S, 0.005 * S, 2, 2.5)),
        matBrass
    ));
    mountOnBounds(plaqueFrame, crownCornice, '+z', 0.003 * S, [0, 0, 0], upperGroup);
    mountSurfaceDecal('shelf_plaque_text', plaqueFrame, plaqueMat, [0.336 * S, 0.076 * S], { face: '+z', surfaceOffset: 0.0045 });

    const bottleGeos = [
        makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.034 * S, 0.13 * S], [0.028 * S, 0.165 * S],
            [0.013 * S, 0.185 * S], [0.013 * S, 0.245 * S], [0.016 * S, 0.252 * S], [0, 0.252 * S]
        ], 10),
        makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.044 * S, 0.095 * S], [0.034 * S, 0.125 * S],
            [0.015 * S, 0.140 * S], [0.015 * S, 0.182 * S], [0.019 * S, 0.190 * S], [0, 0.190 * S]
        ], 10),
        makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.041 * S, 0.068 * S], [0.036 * S, 0.125 * S],
            [0.014 * S, 0.158 * S], [0.014 * S, 0.215 * S], [0.017 * S, 0.222 * S], [0, 0.222 * S]
        ], 10)
    ];
    const corkGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.015 * S, 0.026 * S], [0, 0.026 * S]], 8);
    const labelGeo = makeLatheProfile([[0.0345 * S, 0.045 * S], [0.0355 * S, 0.105 * S]], 10);
    const bottleMats = [matBottleAmber, matBottleEmerald, matBottleRuby, matBottleCrystal];
    const bottleNeckTops = [0.246 * S, 0.184 * S, 0.216 * S];

    const backFrontZ = backCenterZ + L.backThick * 0.5;
    const baseRiserW = L.cabW - 0.11 * S;
    const bottlesPerTier = Math.max(4, Math.min(7, Math.round(widthSpan * 3.6)));

    for (let t = 0; t < L.shelfTiers; t++) {
        const tierW = baseRiserW - t * 0.012 * S;
        const tierD = (L.shelfTiers - t) * L.tierStepD + 0.018 * S;
        const tierCenterY = L.counterY + (t + 0.5) * L.tierStepH - 0.004 * S;
        const tierTopY = L.counterY + (t + 1) * L.tierStepH - 0.004 * S;
        const tierCenterZ = backFrontZ + tierD * 0.5 - 0.006 * S;
        const stepFrontZ = backFrontZ + tierD - 0.006 * S;
        const exposedStepCenterZ = stepFrontZ - L.tierStepD * 0.5;

        const tierBody = markNamedPart(makeMesh(
            `shelf_tier_${t + 1}_riser`,
            bakeConvexEdgeHighlight(makeRoundedBox(tierW, L.tierStepH + 0.008 * S, tierD, 0.010 * S, 2, L.smooth)),
            t % 2 === 0 ? matWoodDark : matWood
        ));
        tierBody.position.set(0, tierCenterY, tierCenterZ);
        upperGroup.add(tierBody);

        const ledStrip = markNamedPart(makeMesh(
            `shelf_tier_${t + 1}_led_strip`,
            makeRoundedBox(tierW - 0.045 * S, 0.014 * S, 0.034 * S, 0.004 * S, 1, 2.5),
            matGlow, false
        ));
        ledStrip.position.set(0, tierTopY + 0.003 * S, exposedStepCenterZ);
        upperGroup.add(ledStrip);

        const railY = tierTopY + 0.044 * S;
        const railZ = stepFrontZ - 0.016 * S;
        const railHalfX = tierW * 0.5 - 0.034 * S;
        makeStrutBetween(
            `shelf_tier_${t + 1}_guardrail`,
            [-railHalfX, railY, railZ],
            [railHalfX, railY, railZ],
            0.0065 * S, matBrass, { parent: upperGroup, embed: 0.006 * S, radialSeg: 8 }
        );
        const postCount = 3;
        for (let p = 0; p < postCount; p++) {
            const px = -railHalfX + (2 * railHalfX * p) / (postCount - 1);
            makeStrutBetween(
                `shelf_tier_${t + 1}_stanchion_${p + 1}`,
                [px, tierTopY - 0.008 * S, railZ],
                [px, railY + 0.004 * S, railZ],
                0.006 * S, matBrass, { parent: upperGroup, embed: 0.008 * S, radialSeg: 8 }
            );
        }

        const usableW = tierW - 0.16 * S;
        for (let b = 0; b < bottlesPerTier; b++) {
            const u = bottlesPerTier === 1 ? 0.5 : b / (bottlesPerTier - 1);
            const jitterX = (rand() - 0.5) * 0.016 * S;
            const bx = -usableW * 0.5 + u * usableW + jitterX;
            const bz = exposedStepCenterZ + (rand() - 0.5) * 0.010 * S;
            const bType = (t * 2 + b) % bottleGeos.length;
            const bMat = bottleMats[(t + b * 2) % bottleMats.length];

            const bottle = makeMesh(`shelf_t${t + 1}_bottle_${b + 1}`, bottleGeos[bType], bMat);
            bottle.position.set(bx, tierTopY + 0.008 * S, bz);
            bottle.rotation.y = (rand() - 0.5) * 0.5;
            upperGroup.add(bottle);

            const cork = makeMesh(`shelf_t${t + 1}_cork_${b + 1}`, corkGeo, bType === 1 ? matBrass : matCork);
            cork.position.set(bx, tierTopY + 0.008 * S + bottleNeckTops[bType], bz);
            upperGroup.add(cork);

            if (bType === 0) {
                const lbl = makeMesh(`shelf_t${t + 1}_label_${b + 1}`, labelGeo, matLabelCream);
                lbl.position.set(bx, tierTopY + 0.008 * S, bz);
                upperGroup.add(lbl);
            }
        }
    }
    for (const g of bottleGeos) g.dispose();
    corkGeo.dispose();
    labelGeo.dispose();

    const glassGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.032 * S, 0.072 * S], [0.027 * S, 0.072 * S], [0.023 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (const [gi, gx] of [L.cabW * 0.34, L.cabW * 0.41].entries()) {
        const tumbler = makeMesh(`shelf_tumbler_${gi + 1}`, glassGeo, matBottleCrystal);
        tumbler.position.set(gx, L.counterY + 0.006 * S, L.cabD * 0.5 - 0.075 * S);
        baseGroup.add(tumbler);
    }
    glassGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.counterY + 0.008 * S, L.cabD * 0.5 - 0.075 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.cabW * 0.32, L.counterY + 0.008 * S, L.cabD * 0.5 - 0.075 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_2', animGroup, [-L.cabW * 0.14, L.counterY + 0.008 * S, L.cabD * 0.5 - 0.075 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_3', animGroup, [L.cabW * 0.16, L.counterY + 0.008 * S, L.cabD * 0.5 - 0.075 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.crownTopY - 0.012 * S, backCenterZ + 0.032 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_shelf_cabinet', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperGroup, { name: 'col_shelf_riser', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}