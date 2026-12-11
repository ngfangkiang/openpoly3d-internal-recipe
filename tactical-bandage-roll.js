// Asset: tactical_bandage_roll | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'tactical_bandage_roll',
    name: 'Tactical Bandage Roll',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_medical', 'tactical_gear'],
    sceneTags: ['bandage', 'medical', 'tactical', 'first_aid', 'consumable', 'loot', 'pickup', 'military', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_drab', options: ['olive_drab', 'desert_tan', 'medic_white', 'night_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rollHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        hasCompressionClip: { type: 'boolean', group: 'structure', default: true },
        hasSterileSleeve: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Field Trauma Roll', values: { colorway: 'olive_drab', accentColor: '', rollHeight: 0.24, hasCompressionClip: true, hasSterileSleeve: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pocket Gauze', values: { colorway: 'medic_white', accentColor: '', rollHeight: 0.18, hasCompressionClip: false, hasSterileSleeve: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Trauma Pack', values: { colorway: 'desert_tan', accentColor: '', rollHeight: 0.30, hasCompressionClip: true, hasSterileSleeve: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night-Ops Beacon Roll', values: { colorway: 'night_ops', accentColor: '#00E5FF', rollHeight: 0.26, hasCompressionClip: true, hasSterileSleeve: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unwrapped Field Roll', values: { colorway: 'olive_drab', accentColor: '#FF3B6B', rollHeight: 0.22, hasCompressionClip: true, hasSterileSleeve: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['field_medkit_case', 'combat_tourniquet_strap', 'tactical_stim_injector', 'military_ammo_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeRecessedPanel, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'medic_white', 'night_ops'], 'olive_drab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rollHeight = clamp(options.rollHeight, 0.18, 0.32, 0.24);
    const hasCompressionClip = options.hasCompressionClip !== undefined ? Boolean(options.hasCompressionClip) : true;
    const hasSterileSleeve = options.hasSterileSleeve !== undefined ? Boolean(options.hasSterileSleeve) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, rollHeight, hasCompressionClip, hasSterileSleeve, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: colorway === 'night_ops' ? 'epic' : 'rare'
    });

    const PALETTES = {
        olive_drab: {
            gauze: '#E6DEC8',
            gauzeDark: '#CFC5AA',
            core: '#7A5B3E',
            sleeve: '#4D5D42',
            webbing: '#353F30',
            metal: '#A6B2BE',
            accent: '#C93B4B',
            led: '#00E5FF'
        },
        desert_tan: {
            gauze: '#EFE6D2',
            gauzeDark: '#D8CCB2',
            core: '#876542',
            sleeve: '#B59B72',
            webbing: '#6E5A3E',
            metal: '#C2B49A',
            accent: '#D9483B',
            led: '#FF9E2C'
        },
        medic_white: {
            gauze: '#F7F4EC',
            gauzeDark: '#DFDACB',
            core: '#8E7152',
            sleeve: '#EAEFF5',
            webbing: '#465260',
            metal: '#B8C4D0',
            accent: '#D63644',
            led: '#00E5FF'
        },
        night_ops: {
            gauze: '#C7CCD1',
            gauzeDark: '#A5ACB4',
            core: '#4E4B48',
            sleeve: '#2E3540',
            webbing: '#232830',
            metal: '#7D8996',
            accent: '#00E5FF',
            led: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_drab;
    const accHex = resolveHex(accentColor, pal.accent);
    const ledHex = resolveHex(accentColor, pal.led);

    const rollH = rollHeight * S;
    const rCoreInner = 0.030 * S;
    const rCoreOuter = 0.040 * S;
    const rOuter = 0.114 * S;
    const rBarrelPeak = rOuter + 0.004 * S;
    const rSleeve = rBarrelPeak + 0.008 * S;
    const rStrap = (hasSterileSleeve ? rSleeve : rBarrelPeak) + 0.008 * S;

    const L = strictLayout({
        S,
        rollH,
        rCoreInner,
        rCoreOuter,
        rOuter,
        rBarrelPeak,
        rSleeve,
        rStrap,
        sleeveBotY: rollH * 0.22,
        sleeveTopY: rollH * 0.78,
        strapBotY: rollH * 0.41,
        strapTopY: rollH * 0.59,
        tailThick: 0.011 * S,
        decalW: 0.118 * S,
        decalH: Math.min(0.082 * S, rollH * 0.42),
        hasCompressionClip,
        hasSterileSleeve
    });

    const matGauze = makeMat('mat_bandage_gauze', 'cloth_accent', {
        color: pal.gauze,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matGauzeShadow = makeMat('mat_bandage_gauze_shadow', 'cloth_accent', {
        color: pal.gauzeDark,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matCore = makeMat('mat_bandage_core', 'wood_natural', {
        color: pal.core,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matSleeve = makeMat('mat_bandage_sleeve', 'primary_surface', {
        color: pal.sleeve,
        roughness: 0.46,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matWebbing = makeMat('mat_bandage_webbing', 'secondary_trim', {
        color: pal.webbing,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'woven_basket'
    });
    const matMetal = makeMat('mat_bandage_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_bandage_accent', 'secondary_trim', {
        color: accHex,
        roughness: 0.34,
        metalness: 0.08
    });
    const matBadgeGloss = makeMat('mat_bandage_badge', 'glass_clear', {
        color: '#FFF6E5',
        roughness: 0.14,
        metalness: 0.12
    });
    const matEmissive = makeMat('mat_bandage_led', 'emissive_core', {
        color: ledHex,
        roughness: 0.16,
        metalness: 0.05,
        emissive: ledHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: ledHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: ledHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_bandage_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7F4EC';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#2E3540';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.fillStyle = accHex;
        const cx = 104;
        const cy = h * 0.5;
        ctx.fillRect(cx - 46, cy - 16, 92, 32);
        ctx.fillRect(cx - 16, cy - 46, 32, 92);

        ctx.fillStyle = '#232830';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('IFAK-04', 180, h * 0.35, 290);

        ctx.fillStyle = '#465260';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('TRAUMA GAUZE', 180, h * 0.62, 290);

        ctx.fillStyle = accHex;
        ctx.fillRect(180, h * 0.77, 260, 12);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.0, alphaTest: 0.35, transparent: false });

    const matBackDecal = makeCanvasDecal('mat_bandage_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EFECE2';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);

        ctx.fillStyle = '#232830';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STERILE 4 IN', w * 0.5, 68, w - 80);

        const bars = [12, 6, 16, 8, 10, 18, 6, 12, 8, 14, 6, 16, 10, 8, 12, 6];
        let bx = 76;
        for (let i = 0; i < bars.length; i++) {
            ctx.fillRect(bx, 108, bars[i], 76);
            bx += bars[i] + 10;
        }

        ctx.fillStyle = '#525964';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('LOT 88-TX-2026', w * 0.5, 212, w - 80);
    }, { width: 512, height: 256, roughness: 0.48, metalness: 0.0, alphaTest: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
        const ac = rHex(applied.accentColor, p.accent);
        const ld = rHex(applied.accentColor, p.led);
        if (matByName.mat_bandage_gauze) matByName.mat_bandage_gauze.color.set(p.gauze);
        if (matByName.mat_bandage_gauze_shadow) matByName.mat_bandage_gauze_shadow.color.set(p.gauzeDark);
        if (matByName.mat_bandage_core) matByName.mat_bandage_core.color.set(p.core);
        if (matByName.mat_bandage_sleeve) matByName.mat_bandage_sleeve.color.set(p.sleeve);
        if (matByName.mat_bandage_webbing) matByName.mat_bandage_webbing.color.set(p.webbing);
        if (matByName.mat_bandage_metal) matByName.mat_bandage_metal.color.set(p.metal);
        if (matByName.mat_bandage_accent) matByName.mat_bandage_accent.color.set(ac);
        if (matByName.mat_bandage_led) {
            matByName.mat_bandage_led.color.set(ld);
            setDayEmissive(matByName.mat_bandage_led, ld, 0.22);
            setNightEmissive(matByName.mat_bandage_led, ld, 1.55);
        }
    });

    // 1. Hollow Cardboard Inner Spool Core (watertight annular lathe)
    const coreGeo = makeLatheProfile([
        [L.rCoreInner, 0],
        [L.rCoreOuter, 0],
        [L.rCoreOuter, L.rollH],
        [L.rCoreInner, L.rollH],
        [L.rCoreInner, 0]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('bandage_inner_core', coreGeo, matCore)));
    coreGeo.dispose();

    const coreLipTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoreInner - 0.002 * S, L.rollH - 0.003 * S],
        [L.rCoreOuter + 0.002 * S, L.rollH - 0.003 * S],
        [L.rCoreOuter + 0.001 * S, L.rollH + 0.003 * S],
        [L.rCoreInner - 0.001 * S, L.rollH + 0.003 * S],
        [L.rCoreInner - 0.002 * S, L.rollH - 0.003 * S]
    ], 18));
    animGroup.add(makeMesh('bandage_core_rim_top', coreLipTopGeo, matCore));
    coreLipTopGeo.dispose();

    const coreLipBotGeo = makeLatheProfile([
        [L.rCoreInner - 0.002 * S, 0],
        [L.rCoreOuter + 0.002 * S, 0],
        [L.rCoreOuter + 0.002 * S, 0.006 * S],
        [L.rCoreInner - 0.002 * S, 0.006 * S],
        [L.rCoreInner - 0.002 * S, 0]
    ], 18);
    animGroup.add(makeMesh('bandage_core_rim_bot', coreLipBotGeo, matCore));
    coreLipBotGeo.dispose();

    // 2. Primary Plump Gauze Roll Body
    const rollGeo = makeLatheProfile([
        [L.rCoreOuter - 0.002 * S, 0],
        [L.rOuter - 0.009 * S, 0],
        [L.rOuter, 0.011 * S],
        [L.rBarrelPeak, L.rollH * 0.5],
        [L.rOuter, L.rollH - 0.011 * S],
        [L.rOuter - 0.009 * S, L.rollH],
        [L.rCoreOuter - 0.002 * S, L.rollH],
        [L.rCoreOuter - 0.002 * S, 0]
    ], 24);
    const rollMesh = markNamedPart(makeMesh('bandage_outer_roll', rollGeo, matGauze));
    animGroup.add(rollMesh);
    rollGeo.dispose();

    // 3. Concentric Wound-Layer Spiral Ridges on Top Face (top_down hero detail)
    for (let i = 0; i < 4; i++) {
        const frac = (i + 1) / 5;
        const rMid = L.rCoreOuter + (L.rOuter - 0.012 * S - L.rCoreOuter) * frac;
        const halfW = 0.0045 * S;
        const ridgeH = (i % 2 === 0 ? 0.0042 : 0.0032) * S;
        const ringGeo = makeLatheProfile([
            [rMid - halfW, L.rollH - 0.002 * S],
            [rMid + halfW, L.rollH - 0.002 * S],
            [rMid + halfW * 0.6, L.rollH + ridgeH],
            [rMid - halfW * 0.6, L.rollH + ridgeH],
            [rMid - halfW, L.rollH - 0.002 * S]
        ], 22);
        const ringMat = i % 2 === 0 ? matGauzeShadow : matGauze;
        animGroup.add(makeMesh(`bandage_spiral_ring_${i + 1}`, ringGeo, ringMat));
        ringGeo.dispose();
    }

    // 4. Sculpted Unrolling Gauze Tail Sweeping Tangentially Along +X/+Z
    const tailY = L.rollH * 0.49;
    const tailHalfH = L.rollH * 0.46;
    const tailPath = [
        [L.rOuter - 0.014 * S, tailY, -0.020 * S],
        [L.rOuter + 0.008 * S, tailY, 0.025 * S],
        [L.rOuter + 0.036 * S, tailY, 0.068 * S],
        [L.rOuter + 0.072 * S, tailY, 0.088 * S],
        [L.rOuter + 0.105 * S, tailY, 0.072 * S],
        [L.rOuter + 0.122 * S, tailY, 0.044 * S]
    ];
    const tailStations = [
        { t: 0.0, profile: 'rect', scaleX: tailHalfH, scaleY: L.tailThick * 0.55 },
        { t: 0.35, profile: 'rect', scaleX: tailHalfH * 0.99, scaleY: L.tailThick * 0.52 },
        { t: 0.72, profile: 'rect', scaleX: tailHalfH * 0.98, scaleY: L.tailThick * 0.50 },
        { t: 1.0, profile: 'rect', scaleX: tailHalfH * 0.97, scaleY: L.tailThick * 0.48 }
    ];
    const tailGeo = makeLoftSurface(tailPath, tailStations, {
        tubularSeg: 16,
        radialSeg: 8,
        normalHint: [0, 1, 0],
        smoothCapNormals: false
    });
    animGroup.add(markNamedPart(makeMesh('bandage_loose_tail', tailGeo, matGauze)));
    tailGeo.dispose();

    // Folded stitched hem at the loose tail tip
    const hemGeo = makeRoundedBox(0.014 * S, tailHalfH * 1.94, 0.016 * S, 0.004 * S, 1, 2.3);
    const hemMesh = makeMesh('bandage_tail_hem', hemGeo, matGauzeShadow);
    hemMesh.position.set(L.rOuter + 0.122 * S, tailY, 0.044 * S);
    hemMesh.rotation.y = 0.48;
    animGroup.add(hemMesh);
    hemGeo.dispose();

    // 5. Always-On Tactical Bandage Safety Pins & Seam Tape (ensures >= 14 meshes & PBR spread in compact_min)
    const pinBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.042 * S, 0.008 * S, 0.002 * S, 1, 2.2));
    const pinHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    for (const [idx, py] of [[1, L.rollH * 0.30], [2, L.rollH * 0.70]]) {
        const bar = makeMesh(`bandage_pin_bar_${idx}`, pinBarGeo, matMetal);
        bar.position.set(L.rOuter + 0.022 * S, py, 0.044 * S);
        bar.rotation.set(0.08, -0.58, 0.12 * (idx === 1 ? 1 : -1));
        animGroup.add(bar);

        const head = makeMesh(`bandage_pin_clasp_${idx}`, pinHeadGeo, matMetal);
        head.position.set(L.rOuter + 0.023 * S, py + 0.020 * S, 0.045 * S);
        head.rotation.y = -0.58;
        animGroup.add(head);
    }
    pinBarGeo.dispose();
    pinHeadGeo.dispose();

    const tapeGeo = makeRoundedBox(0.030 * S, 0.016 * S, 0.008 * S, 0.002 * S, 1, 2.2);
    for (const [idx, py] of [[1, L.rollH * 0.18], [2, L.rollH * 0.82]]) {
        const tape = makeMesh(`bandage_seam_tape_${idx}`, tapeGeo, matSleeve);
        tape.position.set(L.rOuter + 0.008 * S, py, 0.024 * S);
        tape.rotation.y = -0.92;
        animGroup.add(tape);
    }
    tapeGeo.dispose();

    // Top-rim Enamel Medic Pin Badge (always-on glossy focal accent)
    const badgeBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.024 * S, 0.005 * S],
        [0.020 * S, 0.009 * S],
        [0, 0.009 * S]
    ], 14));
    const badgeBase = makeMesh('bandage_med_button_badge', badgeBaseGeo, matBadgeGloss);
    badgeBase.position.set(-0.046 * S, L.rollH - 0.001 * S, 0.046 * S);
    animGroup.add(badgeBase);
    badgeBaseGeo.dispose();

    const crossVGeo = makeRoundedBox(0.007 * S, 0.005 * S, 0.022 * S, 0.0015 * S, 1, 2.2);
    const crossHGeo = makeRoundedBox(0.022 * S, 0.005 * S, 0.007 * S, 0.0015 * S, 1, 2.2);
    const badgeCrossV = makeMesh('bandage_badge_cross_v', crossVGeo, matAccent);
    badgeCrossV.position.set(-0.046 * S, L.rollH + 0.0085 * S, 0.046 * S);
    animGroup.add(badgeCrossV);
    const badgeCrossH = makeMesh('bandage_badge_cross_h', crossHGeo, matAccent);
    badgeCrossH.position.set(-0.046 * S, L.rollH + 0.0092 * S, 0.046 * S);
    animGroup.add(badgeCrossH);
    crossVGeo.dispose();
    crossHGeo.dispose();

    // 6. Optional Printed Sterile Tactical Sleeve + Front/Back Decals + Peel Tab
    if (L.hasSterileSleeve) {
        const sleeveGeo = makeLatheProfile([
            [L.rBarrelPeak + 0.002 * S, L.sleeveBotY],
            [L.rSleeve, L.sleeveBotY + 0.004 * S],
            [L.rSleeve, L.sleeveTopY - 0.004 * S],
            [L.rBarrelPeak + 0.002 * S, L.sleeveTopY],
            [L.rBarrelPeak + 0.002 * S, L.sleeveBotY]
        ], 24);
        const sleeveMesh = markNamedPart(makeMesh('bandage_sterile_sleeve', sleeveGeo, matSleeve));
        animGroup.add(sleeveMesh);
        sleeveGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rSleeve - 0.002 * S, 0],
            [L.rSleeve + 0.0035 * S, 0.002 * S],
            [L.rSleeve + 0.0035 * S, 0.007 * S],
            [L.rSleeve - 0.002 * S, 0.009 * S],
            [L.rSleeve - 0.002 * S, 0]
        ], 24));
        const rimTop = makeMesh('bandage_sleeve_rim_top', rimGeo, matAccent);
        rimTop.position.y = L.sleeveTopY - 0.009 * S;
        animGroup.add(rimTop);

        const rimBot = makeMesh('bandage_sleeve_rim_bot', rimGeo, matAccent);
        rimBot.position.y = L.sleeveBotY;
        animGroup.add(rimBot);
        rimGeo.dispose();

        // Conformal front IFAK emblem decal (+Z) and back sterile lot decal (-Z)
        mountSurfaceDecal('bandage_front_decal', sleeveMesh, matFrontDecal, [L.decalW, L.decalH], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.005 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });
        mountSurfaceDecal('bandage_back_decal', sleeveMesh, matBackDecal, [L.decalW * 0.86, L.decalH * 0.84], {
            face: '-z',
            shape: 'rect',
            surfaceOffset: 0.005 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });

        // Quick-rip tear tab on upper-left shoulder of sleeve
        const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.009 * S, 0.003 * S, 1, 2.3));
        const tearTab = makeMesh('bandage_tear_tab', tabGeo, matAccent);
        const tabAng = -Math.PI * 0.34;
        tearTab.position.set(Math.sin(tabAng) * (L.rSleeve + 0.007 * S), L.sleeveTopY - 0.020 * S, Math.cos(tabAng) * (L.rSleeve + 0.007 * S));
        tearTab.rotation.set(0, tabAng + 0.32, -0.18);
        animGroup.add(tearTab);
        tabGeo.dispose();
    }

    // 7. Optional Tactical Compression Strap, Pressure Clasp, Back MOLLE Loop & Night LED Pip
    if (L.hasCompressionClip) {
        const strapGeo = makeLatheProfile([
            [L.rStrap - 0.006 * S, L.strapBotY],
            [L.rStrap, L.strapBotY + 0.003 * S],
            [L.rStrap, L.strapTopY - 0.003 * S],
            [L.rStrap - 0.006 * S, L.strapTopY],
            [L.rStrap - 0.006 * S, L.strapBotY]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('bandage_retention_strap', strapGeo, matWebbing)));
        strapGeo.dispose();

        // Tactical compression buckle mounted on left-front flank (clear of +Z front decal)
        const claspAng = -Math.PI * 0.42;
        const claspR = L.rStrap + 0.006 * S;
        const claspX = Math.sin(claspAng) * claspR;
        const claspZ = Math.cos(claspAng) * claspR;
        const claspY = (L.strapBotY + L.strapTopY) * 0.5;

        const claspFrameGeo = bakeConvexEdgeHighlight(
            makeRecessedPanel(0.056 * S, 0.052 * S, 0.018 * S, 0.009 * S, 0.007 * S, 0.003 * S, { upAxis: '+z' })
        );
        const claspFrame = markNamedPart(makeMesh('bandage_clasp_frame', claspFrameGeo, matWebbing));
        claspFrame.position.set(claspX, claspY, claspZ);
        claspFrame.rotation.y = claspAng;
        animGroup.add(claspFrame);
        claspFrameGeo.dispose();

        const rollerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.2));
        const roller = makeMesh('bandage_clasp_roller', rollerGeo, matMetal);
        roller.position.set(
            Math.sin(claspAng) * (claspR + 0.007 * S),
            claspY,
            Math.cos(claspAng) * (claspR + 0.007 * S)
        );
        roller.rotation.y = claspAng;
        animGroup.add(roller);
        rollerGeo.dispose();

        // Localized Night-Ops Bio-Indicator LED Pip on top of compression clasp (<= 3% surface area)
        const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.2));
        const ledBezel = makeMesh('bandage_led_housing', ledBezelGeo, matMetal);
        ledBezel.position.set(claspX, claspY + 0.028 * S, claspZ);
        ledBezel.rotation.y = claspAng;
        animGroup.add(ledBezel);
        ledBezelGeo.dispose();

        const ledPipGeo = makeRoundedBox(0.012 * S, 0.008 * S, 0.009 * S, 0.002 * S, 1, 2.4);
        const ledPip = markNamedPart(makeMesh('bandage_led_pip', ledPipGeo, matEmissive, false));
        ledPip.position.set(
            Math.sin(claspAng) * (claspR + 0.006 * S),
            claspY + 0.028 * S,
            Math.cos(claspAng) * (claspR + 0.006 * S)
        );
        ledPip.rotation.y = claspAng;
        animGroup.add(ledPip);
        ledPipGeo.dispose();

        // Back-Left MOLLE Keeper & Metal D-Ring (clear of -Z back decal for crisp back_34 silhouette)
        const molleAng = -Math.PI * 0.76;
        const molleR = L.rStrap + 0.004 * S;
        const molleKeeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.3));
        const molleKeeper = makeMesh('bandage_back_molle_loop', molleKeeperGeo, matWebbing);
        molleKeeper.position.set(Math.sin(molleAng) * molleR, claspY, Math.cos(molleAng) * molleR);
        molleKeeper.rotation.y = molleAng;
        animGroup.add(molleKeeper);
        molleKeeperGeo.dispose();

        const dRingPts = [];
        for (let k = 0; k <= 8; k++) {
            const a = -Math.PI * 0.5 + (k / 8) * Math.PI;
            dRingPts.push([Math.sin(a) * 0.018 * S, Math.cos(a) * 0.016 * S - 0.014 * S, 0]);
        }
        const dRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(dRingPts, 0.004 * S, 10, 6));
        const dRing = makeMesh('bandage_back_dring', dRingGeo, matMetal);
        dRing.position.set(
            Math.sin(molleAng) * (molleR + 0.009 * S),
            claspY - 0.026 * S,
            Math.cos(molleAng) * (molleR + 0.009 * S)
        );
        dRing.rotation.set(0.28, molleAng, 0);
        animGroup.add(dRing);
        dRingGeo.dispose();

        // Twin Chunky Rivet Studs on MOLLE keeper
        const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
        for (const [ri, ryOff] of [[1, 0.022 * S], [2, -0.022 * S]]) {
            const riv = makeMesh(`bandage_molle_rivet_${ri}`, rivetGeo, matMetal);
            riv.position.set(
                Math.sin(molleAng) * (molleR + 0.008 * S),
                claspY + ryOff,
                Math.cos(molleAng) * (molleR + 0.008 * S)
            );
            animGroup.add(riv);
        }
        rivetGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.rollH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bandage_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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