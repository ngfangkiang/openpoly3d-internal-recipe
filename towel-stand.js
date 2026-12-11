// Asset: towel_stand | Pack: interior | OpenPoly3D V1.0 Recipe
// Stepped spa towel stand with draped terrycloth towels, sliding lower linen tray, and side swivel arm.
export const meta = {
    id: 'towel_stand',
    name: 'Spa Towel Stand',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['towel_rack', 'openable_drawer', 'surface_placement'],
    sceneTags: ['towel_stand', 'bathroom', 'spa', 'furniture', 'interior', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'spa_bamboo', options: ['spa_bamboo', 'nordic_oak', 'matte_espresso'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.62, min: 0.48, max: 0.78, step: 0.06 },
        barTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spa Bamboo 3-Tier', values: { colorway: 'spa_bamboo', accentColor: '', widthSpan: 0.62, barTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Nordic 2-Tier', values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 0.48, barTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Espresso Open', values: { colorway: 'matte_espresso', accentColor: '', widthSpan: 0.78, barTiers: 3, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Warm Heated Night Spa', values: { colorway: 'spa_bamboo', accentColor: '#FF9E2C', widthSpan: 0.68, barTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Minimal 2-Tier', values: { colorway: 'nordic_oak', accentColor: '#3B8C5A', widthSpan: 0.72, barTiers: 2, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['bathroom_vanity_cabinet', 'wicker_laundry_hamper', 'spa_step_stool', 'ceramic_soap_caddy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['spa_bamboo', 'nordic_oak', 'matte_espresso'], 'spa_bamboo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.48, 0.78, 0.62);
    const barTiers = clampInt(options.barTiers, 2, 3, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, barTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        spa_bamboo: {
            wood: '#B88952', metal: '#D4A24C', dark: '#4B3A2C',
            towelMain: '#F7EFE2', towelAccent: '#5C8F7B', towelRear: '#D99B78',
            salt: '#E8C698', glow: '#FF9E2C'
        },
        nordic_oak: {
            wood: '#CFA97E', metal: '#B8C4D0', dark: '#4E5662',
            towelMain: '#F4F7FA', towelAccent: '#4C7FB8', towelRear: '#A9BACB',
            salt: '#A7D8E8', glow: '#FFF0A8'
        },
        matte_espresso: {
            wood: '#563927', metal: '#C99848', dark: '#2A2F36',
            towelMain: '#EAE2D6', towelAccent: '#B85A4B', towelRear: '#6E7970',
            salt: '#D8B07A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.spa_bamboo;
    const towelAccentHex = resolveHex(accentColor, pal.towelAccent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barTiers,
        standW: widthSpan * S,
        standD: 0.34 * S,
        footH: 0.048 * S,
        baseThick: 0.048 * S,
        trayH: 0.105 * S,
        trayD: 0.275 * S,
        trayStroke: 0.21 * S,
        rPost: 0.017 * S,
        rBar: 0.0125 * S,
        barY1: 0.72 * S,
        barY2: 0.88 * S,
        barY3: 1.04 * S,
        barZ1: 0.10 * S,
        barZ2: 0.0,
        barZ3: -0.10 * S,
        postInsetX: 0.046 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const baseBottomY = L.footH;
    const baseTopY = L.footH + L.baseThick;
    const postHalfX = L.standW * 0.5 - L.postInsetX;
    const trayW = L.standW - 0.145 * S;
    const trayCenterY = baseTopY + L.trayH * 0.5 + 0.008 * S;

    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        weathering: 'subtle', microKind: 'wood'
    });
    const matMetal = makeMat('mat_stand_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_stand_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.76
    });
    const matTowelMain = makeMat('mat_towel_main', 'cloth_accent', {
        color: pal.towelMain, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTowelAccent = makeMat('mat_towel_accent', 'cloth_accent', {
        color: towelAccentHex, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTowelRear = makeMat('mat_towel_rear', 'cloth_accent', {
        color: pal.towelRear, roughness: 0.87, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: '#DCEFF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matSalt = makeMat('mat_jar_salt', 'stone_mineral', {
        color: pal.salt, roughness: 0.78, metalness: 0.02
    });
    const matCork = makeMat('mat_jar_cork', 'wood_natural', {
        color: '#B98C5E', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matGlow = makeMat('mat_status_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_spa_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2B241E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E6C8';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPA ATELIER', w * 0.5, h * 0.40, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 28px sans-serif';
        ctx.fillText('NO. 04 · HEATED', w * 0.5, h * 0.72, w - 48);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.spa_bamboo;
        const aHex = rHex(applied.accentColor, p.towelAccent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_metal) matByName.mat_stand_metal.color.set(p.metal);
        if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.dark);
        if (matByName.mat_towel_main) matByName.mat_towel_main.color.set(p.towelMain);
        if (matByName.mat_towel_accent) matByName.mat_towel_accent.color.set(aHex);
        if (matByName.mat_towel_rear) matByName.mat_towel_rear.color.set(p.towelRear);
        if (matByName.mat_jar_salt) matByName.mat_jar_salt.color.set(p.salt);
        if (matByName.mat_status_glow) {
            matByName.mat_status_glow.color.set(gHex);
            setDayEmissive(matByName.mat_status_glow, gHex, 0.20);
            setNightEmissive(matByName.mat_status_glow, gHex, 1.45);
        }
    });

    // 1. Primary Base Plinth, Turned Feet & Recessed Tray Bay
    const plinthMesh = markNamedPart(makeMesh(
        'stand_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.standW, L.baseThick, L.standD, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    plinthMesh.position.set(0, baseBottomY + L.baseThick * 0.5, 0);
    animGroup.add(plinthMesh);

    const trayBay = makeMesh(
        'stand_plinth_recess',
        makeRecessedPanel(L.standW - 0.06 * S, 0.022 * S, L.standD - 0.055 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
        matDark
    );
    trayBay.position.set(0, baseTopY + 0.004 * S, 0);
    animGroup.add(trayBay);

    const nightStrip = makeMesh(
        'stand_plinth_night_strip',
        makeRoundedBox(L.standW * 0.62, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    nightStrip.position.set(0, baseBottomY + 0.003 * S, L.standD * 0.5 - 0.016 * S);
    animGroup.add(nightStrip);

    const footGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.012 * S],
        [0.017 * S, 0.020 * S], [0.025 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 12);
    const padGeo = makeLatheProfile([
        [0, 0], [0.021 * S, 0], [0.022 * S, 0.013 * S], [0, 0.013 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.standW * 0.5 - 0.055 * S);
            const fz = sz * (L.standD * 0.5 - 0.052 * S);
            const foot = markNamedPart(makeMesh(`stand_foot_${tag}`, footGeo, matWood));
            foot.position.set(fx, 0, fz);
            const pad = makeMesh(`stand_foot_pad_${tag}`, padGeo, matMetal);
            pad.position.set(fx, 0, fz);
            animGroup.add(foot, pad);
        }
    }
    footGeo.dispose();
    padGeo.dispose();

    // 2. Stepped Uprights, Side Stretchers, Brass Finials & Towel Bars
    const tierDefs = [
        { idx: 1, y: L.barY1, z: L.barZ1 },
        { idx: 2, y: L.barY2, z: L.barZ2 }
    ];
    if (L.barTiers >= 3) {
        tierDefs.push({ idx: 3, y: L.barY3, z: L.barZ3 });
    }

    const finialGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.18, 0], [L.rPost * 1.24, 0.014 * S],
        [L.rPost * 0.86, 0.028 * S], [L.rPost * 0.96, 0.040 * S], [0, 0.048 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rBar * 1.55, 0], [L.rBar * 1.62, 0.010 * S],
        [L.rBar * 1.48, 0.020 * S], [0, 0.020 * S]
    ], 12);

    for (const tier of tierDefs) {
        const postH = tier.y - baseTopY + 0.032 * S;
        const postGeo = makeLatheProfile([
            [0, 0], [L.rPost * 1.14, 0], [L.rPost * 1.06, postH * 0.45],
            [L.rPost * 0.96, postH], [0, postH]
        ], 12);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const px = sx * postHalfX;
            const post = markNamedPart(makeMesh(`stand_post_t${tier.idx}_${sideTag}`, postGeo, matWood));
            post.position.set(px, baseTopY - 0.018 * S, tier.z);
            const finial = makeMesh(`stand_finial_t${tier.idx}_${sideTag}`, finialGeo, matMetal);
            finial.position.set(px, tier.y + 0.008 * S, tier.z);
            const collar = makeMesh(`stand_bar_collar_t${tier.idx}_${sideTag}`, collarGeo, matMetal);
            collar.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            collar.position.set(px - sx * (L.rPost * 0.72), tier.y - 0.014 * S, tier.z);
            animGroup.add(post, finial, collar);
        }
        postGeo.dispose();

        const barMesh = markNamedPart(makeStrutBetween(
            `stand_towel_bar_t${tier.idx}`,
            [-postHalfX, tier.y - 0.014 * S, tier.z],
            [postHalfX, tier.y - 0.014 * S, tier.z],
            L.rBar,
            matMetal,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 12 }
        ));
        barMesh.castShadow = true;
    }
    finialGeo.dispose();
    collarGeo.dispose();

    // Heated rail status pill on front-right finial collar
    const statusLed = makeMesh(
        'stand_heat_status_led',
        makeRoundedBox(0.016 * S, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    );
    statusLed.position.set(-postHalfX, L.barY1 - 0.048 * S, L.barZ1 + L.rPost * 0.92);
    animGroup.add(statusLed);

    // Side horizontal connecting rails & rear structural backrest panel (back_34 polish)
    const rearTierZ = tierDefs[tierDefs.length - 1].z;
    const frontTierZ = tierDefs[0].z;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const px = sx * postHalfX;
        makeStrutBetween(
            `stand_side_rail_low_${sideTag}`,
            [px, baseTopY + L.trayH + 0.055 * S, frontTierZ],
            [px, baseTopY + L.trayH + 0.055 * S, rearTierZ],
            0.011 * S,
            matWood,
            { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
        );
        makeStrutBetween(
            `stand_side_rail_mid_${sideTag}`,
            [px, L.barY1 - 0.16 * S, frontTierZ],
            [px, L.barY1 - 0.16 * S, rearTierZ],
            0.010 * S,
            matDark,
            { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }
        );
    }

    const rearPanelW = (postHalfX * 2) - L.rPost * 1.4;
    const rearPanelH = 0.24 * S;
    const rearPanelY = baseTopY + L.trayH + 0.16 * S;
    const rearPanel = markNamedPart(makeMesh(
        'stand_rear_louver_panel',
        makeRecessedPanel(rearPanelW, rearPanelH, 0.026 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    rearPanel.position.set(0, rearPanelY, rearTierZ);
    animGroup.add(rearPanel);

    for (let i = 0; i < 3; i++) {
        const slatY = rearPanelY + (i - 1) * 0.046 * S;
        const slat = makeMesh(
            `stand_rear_slat_${i + 1}`,
            makeRoundedBox(rearPanelW - 0.052 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4),
            matDark
        );
        slat.position.set(0, slatY, rearTierZ - 0.006 * S);
        slat.rotation.x = 0.22;
        animGroup.add(slat);
    }

    // Rear brass maker plaque mounted cleanly in front of the rear frame
    const plaqueFrame = makeMesh(
        'stand_rear_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.4)),
        matMetal
    );
    mountOnBounds(plaqueFrame, rearPanel, '-z', 0.002 * S, [0, 0.088 * S, 0], animGroup);
    mountSurfaceDecal('stand_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [0.112 * S, 0.042 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 3. Sculpted Draped Terrycloth Towels (Watertight U-Arch Extrusions)
    const buildDrapedTowel = (name, barY, barZ, towelW, frontDrop, backDrop, xOffset, towelMat, stripeMat) => {
        const rWrap = L.rBar + 0.006 * S;
        const thick = 0.016 * S;
        const rOuter = rWrap + thick;
        const pts = [];
        const arcSegs = 7;
        // Front inner edge up to arch
        pts.push([rWrap, -frontDrop]);
        pts.push([rWrap, 0]);
        for (let i = 0; i <= arcSegs; i++) {
            const ang = (i / arcSegs) * Math.PI;
            pts.push([Math.cos(ang) * rWrap, Math.sin(ang) * rWrap]);
        }
        // Back inner edge down
        pts.push([-rWrap, -backDrop]);
        // Back outer hem & edge up
        pts.push([-rOuter, -backDrop]);
        pts.push([-rOuter - 0.004 * S, -backDrop * 0.45]);
        for (let i = arcSegs; i >= 0; i--) {
            const ang = (i / arcSegs) * Math.PI;
            pts.push([Math.cos(ang) * rOuter, Math.sin(ang) * rOuter]);
        }
        // Front outer edge down with subtle soft billow
        pts.push([rOuter + 0.005 * S, -frontDrop * 0.48]);
        pts.push([rOuter, -frontDrop]);

        const towelGeo = makeBeveledExtrude(pts, towelW, 0.006 * S, {
            axis: 'x', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.06
        });
        const towelMesh = markNamedPart(makeMesh(name, towelGeo, towelMat));
        towelMesh.position.set(xOffset, barY - 0.014 * S, barZ);
        animGroup.add(towelMesh);

        // Woven accent border bands on front and rear hems
        const bandH = 0.026 * S;
        const bandFront = makeMesh(
            `${name}_band_f`,
            makeRoundedBox(towelW + 0.008 * S, bandH, 0.008 * S, 0.003 * S, 1, 2.4),
            stripeMat
        );
        bandFront.position.set(xOffset, barY - 0.014 * S - frontDrop + 0.048 * S, barZ + rOuter + 0.002 * S);
        const bandBack = makeMesh(
            `${name}_band_b`,
            makeRoundedBox(towelW + 0.008 * S, bandH, 0.008 * S, 0.003 * S, 1, 2.4),
            stripeMat
        );
        bandBack.position.set(xOffset, barY - 0.014 * S - backDrop + 0.048 * S, barZ - rOuter - 0.002 * S);
        animGroup.add(bandFront, bandBack);
    };

    const usableSpan = postHalfX * 2 - 0.09 * S;
    buildDrapedTowel(
        'towel_hand_front',
        L.barY1, L.barZ1,
        usableSpan * 0.46, 0.25 * S, 0.21 * S,
        -usableSpan * 0.16, matTowelAccent, matTowelMain
    );
    buildDrapedTowel(
        'towel_bath_mid',
        L.barY2, L.barZ2,
        usableSpan * 0.62, 0.34 * S, 0.29 * S,
        usableSpan * 0.10, matTowelMain, matTowelAccent
    );
    if (L.barTiers >= 3) {
        buildDrapedTowel(
            'towel_sheet_rear',
            L.barY3, L.barZ3,
            usableSpan * 0.68, 0.38 * S, 0.35 * S,
            -usableSpan * 0.05, matTowelRear, matTowelMain
        );
    }

    // 4. Sliding Lower Linen Tray (`prismatic_slide` + Rolled Spa Towels & Bath Salts Jar)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_linen_pivot', animGroup, [0, trayCenterY, L.standD * 0.5 - 0.025 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_linen_offset', { pos: [0, 0, openAmount * L.trayStroke] });

    const trayBox = markNamedPart(makeMesh(
        'stand_linen_tray_box',
        makeRecessedPanel(trayW, L.trayH, L.trayD, 0.018 * S, L.trayH * 0.76, 0.006 * S, { upAxis: '+y' }),
        matWood
    ));
    trayBox.position.set(0, 0, -L.trayD * 0.5);

    const trayFront = makeMesh(
        'stand_linen_tray_front',
        bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.012 * S, L.trayH + 0.008 * S, 0.020 * S, 0.007 * S, 2, L.smooth)),
        matWood
    );
    trayFront.position.set(0, 0, 0.004 * S);

    const pullBar = makeMesh(
        'stand_tray_pull_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.018 * S, 0.016 * S, 0.006 * S, 1, 2.5)),
        matMetal
    );
    pullBar.position.set(0, 0.006 * S, 0.032 * S);
    drawerOff.add(trayBox, trayFront, pullBar);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `stand_tray_pull_post_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.042 * S, 0.006 * S, 0.008 * S],
            [sx * 0.042 * S, 0.006 * S, 0.030 * S],
            0.006 * S,
            matMetal,
            { parent: drawerOff, embed: 0.006 * S, radialSeg: 8 }
        );
    }

    // Two rolled spa towels inside the sliding linen tray
    const rRoll = 0.042 * S;
    const rollLen = L.trayD * 0.72;
    const rollGeo = makeLatheProfile([
        [0, 0], [rRoll * 0.76, 0], [rRoll, 0.014 * S],
        [rRoll * 0.96, rollLen * 0.5], [rRoll, rollLen - 0.014 * S],
        [rRoll * 0.76, rollLen], [0, rollLen]
    ], 14);
    const trayFloorY = -L.trayH * 0.5 + L.trayH * 0.24;
    const rollPositions = [
        { name: 'towel_roll_1', x: -trayW * 0.24, mat: matTowelMain, tilt: (rand() - 0.5) * 0.08 },
        { name: 'towel_roll_2', x: -trayW * 0.02, mat: matTowelAccent, tilt: (rand() - 0.5) * 0.08 }
    ];
    for (const rDef of rollPositions) {
        const rollMesh = makeMesh(rDef.name, rollGeo, rDef.mat);
        rollMesh.rotation.set(Math.PI * 0.5, rDef.tilt, 0);
        rollMesh.position.set(rDef.x, trayFloorY + rRoll * 0.92, -L.trayD * 0.5 - rollLen * 0.5);
        drawerOff.add(rollMesh);
    }
    rollGeo.dispose();

    // Frosted glass bath-salts apothecary jar on right side of tray
    const jarX = trayW * 0.27;
    const jarZ = -L.trayD * 0.5;
    const jarH = 0.115 * S;
    const rJar = 0.038 * S;
    const jarGeo = makeLatheProfile([
        [0, 0], [rJar * 0.88, 0], [rJar, 0.016 * S], [rJar, jarH * 0.68],
        [rJar * 0.62, jarH * 0.84], [rJar * 0.66, jarH], [0, jarH]
    ], 14);
    const jarMesh = makeMesh('spa_bath_salts_jar', jarGeo, matGlass, false);
    jarMesh.position.set(jarX, trayFloorY, jarZ);
    const saltGeo = makeLatheProfile([
        [0, 0.008 * S], [rJar * 0.82, 0.008 * S], [rJar * 0.84, jarH * 0.56], [0, jarH * 0.56]
    ], 12);
    const saltMesh = makeMesh('spa_bath_salts_core', saltGeo, matSalt);
    saltMesh.position.set(jarX, trayFloorY, jarZ);
    const corkGeo = makeLatheProfile([
        [0, 0], [rJar * 0.50, 0], [rJar * 0.58, 0.026 * S], [0, 0.028 * S]
    ], 12);
    const corkMesh = makeMesh('spa_bath_salts_cork', corkGeo, matCork);
    corkMesh.position.set(jarX, trayFloorY + jarH - 0.006 * S, jarZ);
    drawerOff.add(jarMesh, saltMesh, corkMesh);
    jarGeo.dispose();
    saltGeo.dispose();
    corkGeo.dispose();

    // 5. Articulated Side Swivel Robe Arm (`rigid_pivot` Y-axis on +X upright)
    const swivelArmLen = 0.16 * S;
    const swivelPivot = markNamedPart(mountPivotAtLocal(
        'swivel_arm_pivot',
        animGroup,
        [postHalfX + L.rPost * 0.85, L.barY2 - 0.10 * S, L.barZ2],
        { role: 'swivel_bar', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-75, 75] }, defaultOpenRatio: openAmount }
    ));
    const swivelOff = makeOffsetGroup(swivelPivot, 'swivel_arm_offset', { rot: [0, openAmount * 0.85, 0] });

    const knuckleGeo = makeLatheProfile([
        [0, -0.018 * S], [0.020 * S, -0.018 * S], [0.022 * S, 0], [0.020 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const knuckle = makeMesh('swivel_hinge_knuckle', knuckleGeo, matMetal);
    knuckleGeo.dispose();
    swivelOff.add(knuckle);

    makeStrutBetween(
        'swivel_robe_bar',
        [-0.012 * S, 0, 0],
        [swivelArmLen, 0, 0],
        0.009 * S,
        matMetal,
        { parent: swivelOff, embed: 0.010 * S, radialSeg: 10 }
    );

    const knobGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.018 * S, 0.012 * S], [0.016 * S, 0.024 * S], [0, 0.030 * S]
    ], 12);
    const endKnob = makeMesh('swivel_bar_knob', knobGeo, matMetal);
    endKnob.rotation.z = -Math.PI * 0.5;
    endKnob.position.set(swivelArmLen - 0.004 * S, 0, 0);
    knobGeo.dispose();
    swivelOff.add(endKnob);

    // Small folded washcloth hanging from the swivel arm
    const washcloth = makeMesh(
        'swivel_washcloth_loop',
        makeRoundedBox(0.068 * S, 0.13 * S, 0.028 * S, 0.010 * S, 2, 2.3),
        matTowelAccent
    );
    washcloth.position.set(swivelArmLen * 0.56, -0.062 * S, 0);
    swivelOff.add(washcloth);

    // 6. Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, baseTopY + 0.012 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, trayFloorY + 0.02 * S, -L.trayD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', swivelOff, [swivelArmLen * 0.78, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_stand_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(drawerOff, { name: 'col_linen_tray', type: 'box', parentNode: drawerOff, layer: 'prop' });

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