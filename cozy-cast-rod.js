// Asset: cozy_cast_rod | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Pivot: grip-center (+Y tip, +Z reel/guides)
// 5-Layer vinyl_chibi baitcasting rod: split cork grip, trigger reel seat, rotary reel, tapered blank & guides, glow tip-top + stowed bobber.

export const meta = {
    id: 'cozy_cast_rod',
    name: 'Cozy Master Cast Rod',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_tool', 'two_handed_optional', 'rotary_reel', 'energy_core'],
    sceneTags: ['fishing', 'cast_rod', 'rod', 'tool', 'cozy', 'outdoor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bamboo_brass', options: ['bamboo_brass', 'cobalt_pro', 'crimson_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rodLength: { type: 'number', group: 'proportion', default: 1.22, min: 0.94, max: 1.50, step: 0.08 },
        guideCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasBaitcastReel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Master Baitcaster', values: { colorway: 'bamboo_brass', accentColor: '', rodLength: 1.22, guideCount: 5, hasBaitcastReel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Creek Ultralight', values: { colorway: 'cobalt_pro', accentColor: '', rodLength: 0.94, guideCount: 3, hasBaitcastReel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Surf Heavy Caster', values: { colorway: 'crimson_carbon', accentColor: '', rodLength: 1.50, guideCount: 7, hasBaitcastReel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Glow Angler', values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', rodLength: 1.26, guideCount: 6, hasBaitcastReel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tenkara Bamboo', values: { colorway: 'bamboo_brass', accentColor: '#FF9E2C', rodLength: 1.14, guideCount: 4, hasBaitcastReel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cozy_tackle_box', 'woven_fish_creel', 'dockside_brass_lantern', 'wooden_landing_net'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeRoundedBox,
        makeBeveledExtrude, makeCogPoints, makeTaperedTube, makeStrutBetween,
        makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bamboo_brass', 'cobalt_pro', 'crimson_carbon'], 'bamboo_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rodLength = clamp(options.rodLength, 0.94, 1.50, 1.22);
    const guideCount = clampInt(options.guideCount, 3, 7, 5);
    const hasBaitcastReel = options.hasBaitcastReel !== undefined ? Boolean(options.hasBaitcastReel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rodLength, guideCount, hasBaitcastReel, nightMode, scale: S });

    inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: 'rare' });

    const PALETTES = {
        bamboo_brass: { blank: '#B9874E', metal: '#D4A24C', dark: '#363C45', cork: '#C89E6E', wrap: '#3B8C5A', bobber: '#D9434E', cream: '#FFF4E0', glow: '#FF9E2C' },
        cobalt_pro: { blank: '#2D5DA8', metal: '#B8C4D0', dark: '#2A3038', cork: '#B8926A', wrap: '#2F81F7', bobber: '#FF6B35', cream: '#EEF5FB', glow: '#00E5FF' },
        crimson_carbon: { blank: '#9E2A3B', metal: '#C89B54', dark: '#262A30', cork: '#9E7854', wrap: '#C93B4B', bobber: '#E63946', cream: '#FFF6E5', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.bamboo_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rodLen: rodLength * S,
        guideCount,
        hasBaitcastReel,
        buttBotY: -0.295 * S,
        rearGripBotY: -0.252 * S,
        rearGripTopY: -0.155 * S,
        foreGripBotY: -0.072 * S,
        foreGripTopY: 0.074 * S,
        seatBotY: 0.066 * S,
        seatTopY: 0.194 * S,
        blankStartY: 0.175 * S,
        blankLen: Math.max(0.68, rodLength - 0.24) * S,
        rGrip: 0.024 * S,
        rButtCap: 0.029 * S,
        rSeat: 0.022 * S,
        rBlankBase: 0.0155 * S,
        rBlankTip: 0.0055 * S,
        tipFlexZ: 0.072 * S,
        reelY: 0.132 * S,
        reelZ: 0.056 * S,
        reelBodyW: 0.078 * S,
        reelBodyH: 0.068 * S,
        reelBodyD: 0.076 * S,
        rSpool: 0.024 * S,
        rBobber: 0.024 * S
    });

    const matBlank = makeMat('mat_rod_blank', 'primary_surface', { color: pal.blank, roughness: 0.44, metalness: 0.08 });
    const matCork = makeMat('mat_rod_cork', 'wood_natural', { color: pal.cork, roughness: 0.78, metalness: 0.02, microKind: 'cork' });
    const matMetal = makeMat('mat_rod_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDark = makeMat('mat_rod_dark', 'secondary_trim', { color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'rubber' });
    const matWrap = makeMat('mat_rod_wrap', 'cloth_accent', { color: pal.wrap, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matBobber = makeMat('mat_rod_bobber', 'cloth_accent', { color: pal.bobber, roughness: 0.18, metalness: 0.04 });
    const matCream = makeMat('mat_rod_cream', 'primary_surface', { color: pal.cream, roughness: 0.36, metalness: 0.02 });
    const matLine = makeMat('mat_rod_line', 'secondary_trim', { color: '#DCE8F2', roughness: 0.30, metalness: 0.10 });
    const matGlow = makeMat('mat_rod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bamboo_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rod_blank) matByName.mat_rod_blank.color.set(p.blank);
        if (matByName.mat_rod_cork) matByName.mat_rod_cork.color.set(p.cork);
        if (matByName.mat_rod_metal) matByName.mat_rod_metal.color.set(p.metal);
        if (matByName.mat_rod_dark) matByName.mat_rod_dark.color.set(p.dark);
        if (matByName.mat_rod_wrap) matByName.mat_rod_wrap.color.set(p.wrap);
        if (matByName.mat_rod_bobber) matByName.mat_rod_bobber.color.set(p.bobber);
        if (matByName.mat_rod_cream) matByName.mat_rod_cream.color.set(p.cream);
        if (matByName.mat_rod_glow) {
            matByName.mat_rod_glow.color.set(g);
            setDayEmissive(matByName.mat_rod_glow, g, 0.30);
            setNightEmissive(matByName.mat_rod_glow, g, 1.50);
        }
    });

    function evalBlankPoint(t) {
        const u = Math.max(0, Math.min(1, t));
        const y = L.blankStartY + u * L.blankLen;
        const flexU = u > 0.32 ? (u - 0.32) / 0.68 : 0;
        const z = flexU * flexU * L.tipFlexZ;
        const r = L.rBlankTip + (L.rBlankBase - L.rBlankTip) * Math.pow(1 - u, 1.32);
        return { pos: [0, y, z], r };
    }

    // Layer 1: Flared Butt Cap, Split Cork Fighting Grip & Main Fore-Grip (centered around [0, 0, 0])
    const buttCapGeo = makeLatheProfile([
        [0, L.buttBotY],
        [L.rButtCap * 0.72, L.buttBotY + 0.004 * S],
        [L.rButtCap, L.buttBotY + 0.018 * S],
        [L.rButtCap * 0.94, L.buttBotY + 0.036 * S],
        [L.rGrip * 0.92, L.buttBotY + 0.048 * S],
        [0, L.buttBotY + 0.048 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('rod_butt_cap', buttCapGeo, matDark)));
    buttCapGeo.dispose();

    const buttTrimGeo = makeLatheProfile([
        [0, L.rearGripBotY - 0.008 * S],
        [L.rGrip * 1.12, L.rearGripBotY - 0.008 * S],
        [L.rGrip * 1.16, L.rearGripBotY + 0.004 * S],
        [L.rGrip * 1.04, L.rearGripBotY + 0.012 * S],
        [0, L.rearGripBotY + 0.012 * S]
    ], 16);
    animGroup.add(makeMesh('rod_butt_trim_ring', buttTrimGeo, matMetal));
    buttTrimGeo.dispose();

    const rearGripGeo = makeLatheProfile([
        [0, L.rearGripBotY + 0.006 * S],
        [L.rGrip * 1.02, L.rearGripBotY + 0.010 * S],
        [L.rGrip * 1.14, (L.rearGripBotY + L.rearGripTopY) * 0.5],
        [L.rGrip * 0.96, L.rearGripTopY - 0.008 * S],
        [L.rBlankBase * 1.12, L.rearGripTopY + 0.006 * S],
        [0, L.rearGripTopY + 0.006 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('rod_rear_cork_grip', rearGripGeo, matCork)));
    rearGripGeo.dispose();

    const splitShaftGeo = makeLatheProfile([
        [0, L.rearGripTopY - 0.014 * S],
        [L.rBlankBase * 1.06, L.rearGripTopY - 0.014 * S],
        [L.rBlankBase * 1.02, L.foreGripBotY + 0.014 * S],
        [0, L.foreGripBotY + 0.014 * S]
    ], 14);
    animGroup.add(makeMesh('rod_split_grip_shaft', splitShaftGeo, matBlank));
    splitShaftGeo.dispose();

    const splitTrimTopGeo = makeLatheProfile([
        [0, L.foreGripBotY - 0.010 * S],
        [L.rGrip * 0.98, L.foreGripBotY - 0.010 * S],
        [L.rGrip * 1.08, L.foreGripBotY + 0.002 * S],
        [L.rGrip * 1.00, L.foreGripBotY + 0.010 * S],
        [0, L.foreGripBotY + 0.010 * S]
    ], 16);
    animGroup.add(makeMesh('rod_fore_trim_ring', splitTrimTopGeo, matMetal));
    splitTrimTopGeo.dispose();

    const foreGripGeo = makeLatheProfile([
        [0, L.foreGripBotY + 0.004 * S],
        [L.rGrip * 0.96, L.foreGripBotY + 0.010 * S],
        [L.rGrip * 1.12, -0.015 * S],
        [L.rGrip * 1.16, 0.018 * S],
        [L.rGrip * 1.04, L.foreGripTopY - 0.008 * S],
        [L.rSeat * 0.96, L.foreGripTopY + 0.006 * S],
        [0, L.foreGripTopY + 0.006 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('rod_main_cork_grip', foreGripGeo, matCork)));
    foreGripGeo.dispose();

    const gripWrapGeo = wrapRibbonOnSurface((y) => {
        const u = (y - L.foreGripBotY) / (L.foreGripTopY - L.foreGripBotY);
        return L.rGrip * (1.02 + 0.14 * Math.sin(u * Math.PI));
    }, L.foreGripBotY + 0.018 * S, L.foreGripTopY - 0.018 * S, {
        turns: 3.5, samples: 40, thickness: 0.0036 * S, width: 0.014 * S, embed: 0.0012 * S, profile: 'strap'
    });
    animGroup.add(makeMesh('rod_grip_spiral_wrap', gripWrapGeo, matWrap));
    gripWrapGeo.dispose();

    // Layer 2: Sculpted Reel Seat, Trigger Hook, Winding Check & Brand Crest Decal
    const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSeat * 2.15, L.seatTopY - L.seatBotY, L.rSeat * 2.45, 0.010 * S, 2, 2.4));
    const seatMesh = markNamedPart(makeMesh('rod_reel_seat', seatGeo, matDark));
    seatMesh.position.set(0, (L.seatBotY + L.seatTopY) * 0.5, 0.004 * S);
    animGroup.add(seatMesh);
    seatGeo.dispose();

    const triggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.002 * S, 0.022 * S],
        [-0.036 * S, 0.012 * S],
        [-0.056 * S, -0.024 * S],
        [-0.044 * S, -0.036 * S],
        [-0.022 * S, -0.018 * S],
        [0.004 * S, -0.022 * S]
    ], 0.020 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 2 }), 0.12);
    const triggerMesh = markNamedPart(makeMesh('rod_casting_trigger', triggerGeo, matDark));
    triggerMesh.position.set(0, L.seatBotY + 0.026 * S, -L.rSeat * 0.82);
    animGroup.add(triggerMesh);
    triggerGeo.dispose();

    const lockNutGeo = makeLatheProfile([
        [0, L.seatTopY - 0.014 * S],
        [L.rSeat * 1.24, L.seatTopY - 0.014 * S],
        [L.rSeat * 1.28, L.seatTopY + 0.004 * S],
        [L.rSeat * 1.12, L.seatTopY + 0.016 * S],
        [L.rBlankBase * 1.15, L.seatTopY + 0.026 * S],
        [0, L.seatTopY + 0.026 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('rod_winding_check', lockNutGeo, matMetal)));
    lockNutGeo.dispose();

    const badgeMat = makeCanvasDecal('mat_rod_brand_badge', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.dark;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAST PRO', w * 0.5, h * 0.36, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(w * 0.22, h * 0.56, w * 0.56, 8);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('MK-IV', w * 0.5, h * 0.76, w - 36);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.32 });
    mountSurfaceDecal('rod_seat_badge', seatMesh, badgeMat, [0.044 * S, 0.088 * S], { face: '+x', surfaceOffset: 0.004 * S, parent: animGroup });

    // Layer 3: Tapered Two-Piece Rod Blank, Ferrule Joint & Hook Keeper
    const blankPts = [];
    const blankRadii = [];
    blankPts.push([0, L.blankStartY - 0.038 * S, 0]);
    blankRadii.push(L.rBlankBase * 1.04);
    for (let i = 0; i <= 8; i++) {
        const pt = evalBlankPoint(i / 8);
        blankPts.push(pt.pos);
        blankRadii.push(pt.r);
    }
    const blankGeo = makeTaperedTube(blankPts, blankRadii, 28, 12, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('rod_tapered_blank', blankGeo, matBlank)));
    blankGeo.dispose();

    const ferrulePt = evalBlankPoint(0.46);
    const ferruleGeo = makeLatheProfile([
        [0, -0.024 * S],
        [ferrulePt.r * 1.38, -0.024 * S],
        [ferrulePt.r * 1.48, -0.012 * S],
        [ferrulePt.r * 1.48, 0.012 * S],
        [ferrulePt.r * 1.38, 0.024 * S],
        [0, 0.024 * S]
    ], 14);
    const ferruleMesh = markNamedPart(makeMesh('rod_ferrule_collar', ferruleGeo, matMetal));
    ferruleMesh.position.set(ferrulePt.pos[0], ferrulePt.pos[1], ferrulePt.pos[2]);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const keeperPt = evalBlankPoint(0.065);
    const keeperRingGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 14);
    const keeperRing = makeMesh('rod_hook_keeper', keeperRingGeo, matMetal);
    keeperRing.position.set(0, keeperPt.pos[1], keeperPt.pos[2] + keeperPt.r + 0.011 * S);
    keeperRing.rotation.y = Math.PI * 0.5;
    animGroup.add(keeperRing);
    keeperRingGeo.dispose();
    animGroup.add(makeStrutBetween('rod_hook_keeper_foot', [0, keeperPt.pos[1], keeperPt.pos[2]], [0, keeperPt.pos[1], keeperPt.pos[2] + keeperPt.r + 0.006 * S], 0.004 * S, matWrap, { embed: 0.005 * S }));

    // Layer 4: Chunky Ceramic Line Guides + Luminous Tip-Top & Energy Core
    const guideEyePositions = [];
    for (let i = 0; i < L.guideCount; i++) {
        const u = 0.16 + (L.guideCount > 1 ? (i / (L.guideCount - 1)) * 0.72 : 0.36);
        const pt = evalBlankPoint(u);
        const ringScale = 1.0 - u * 0.52;
        const rGuide = (0.020 * ringScale + 0.006) * S;
        const standOff = pt.r + rGuide + (0.011 * ringScale + 0.004) * S;
        const footSpan = (0.024 * ringScale + 0.010) * S;

        const wrapGeo = makeLatheProfile([
            [0, -footSpan * 0.72],
            [pt.r * 1.24, -footSpan * 0.72],
            [pt.r * 1.28, 0],
            [pt.r * 1.24, footSpan * 0.72],
            [0, footSpan * 0.72]
        ], 10);
        const wrapMesh = makeMesh(`rod_guide_wrap_${i + 1}`, wrapGeo, matWrap);
        wrapMesh.position.set(0, pt.pos[1], pt.pos[2]);
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        const eyePos = [0, pt.pos[1], pt.pos[2] + standOff];
        guideEyePositions.push(eyePos);

        const rFrame = Math.max(0.0032 * S, 0.0044 * S * ringScale);
        animGroup.add(makeStrutBetween(`rod_guide_foot_bot_${i + 1}`, [0, pt.pos[1] - footSpan * 0.58, pt.pos[2]], [0, pt.pos[1], pt.pos[2] + standOff - rGuide * 0.72], rFrame, matMetal, { embed: 0.005 * S }));
        animGroup.add(makeStrutBetween(`rod_guide_foot_top_${i + 1}`, [0, pt.pos[1] + footSpan * 0.58, pt.pos[2]], [0, pt.pos[1], pt.pos[2] + standOff - rGuide * 0.72], rFrame, matMetal, { embed: 0.005 * S }));

        const outerRingGeo = new THREE.TorusGeometry(rGuide, rFrame * 1.08, 8, 14);
        const outerRing = markNamedPart(makeMesh(`rod_guide_ring_${i + 1}`, outerRingGeo, matMetal));
        outerRing.position.set(eyePos[0], eyePos[1], eyePos[2]);
        outerRing.rotation.x = Math.PI * 0.5;
        animGroup.add(outerRing);
        outerRingGeo.dispose();

        const ceramicGeo = new THREE.TorusGeometry(rGuide * 0.78, rFrame * 0.68, 6, 12);
        const ceramicRing = makeMesh(`rod_guide_ceramic_${i + 1}`, ceramicGeo, matDark);
        ceramicRing.position.set(eyePos[0], eyePos[1], eyePos[2]);
        ceramicRing.rotation.x = Math.PI * 0.5;
        animGroup.add(ceramicRing);
        ceramicGeo.dispose();
    }

    const tipPt = evalBlankPoint(1.0);
    const tipCollarGeo = makeLatheProfile([
        [0, -0.022 * S],
        [tipPt.r * 1.55, -0.022 * S],
        [tipPt.r * 1.75, 0.004 * S],
        [tipPt.r * 1.45, 0.016 * S],
        [0, 0.016 * S]
    ], 12);
    const tipCollar = markNamedPart(makeMesh('rod_tip_top_collar', tipCollarGeo, matMetal));
    tipCollar.position.set(tipPt.pos[0], tipPt.pos[1], tipPt.pos[2]);
    animGroup.add(tipCollar);
    tipCollarGeo.dispose();

    const tipRingPos = [0, tipPt.pos[1] + 0.010 * S, tipPt.pos[2] + 0.015 * S];
    const tipRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0038 * S, 8, 14);
    const tipRing = makeMesh('rod_tip_top_ring', tipRingGeo, matMetal);
    tipRing.position.set(tipRingPos[0], tipRingPos[1], tipRingPos[2]);
    tipRing.rotation.x = Math.PI * 0.5;
    animGroup.add(tipRing);
    tipRingGeo.dispose();
    animGroup.add(makeStrutBetween('rod_tip_top_bridge', tipPt.pos, [0, tipRingPos[1], tipRingPos[2] - 0.008 * S], 0.0036 * S, matMetal, { embed: 0.005 * S }));

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, tipPt.pos[1] + 0.026 * S, tipPt.pos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const tipBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    corePivot.add(makeMesh('rod_tip_glow_bead', tipBeadGeo, matGlow, false));
    tipBeadGeo.dispose();

    // Layer 5: Optional Baitcasting Reel Assembly, Rotary Spool/Crank, Fishing Line & Stowed Bobber
    if (L.hasBaitcastReel) {
        animGroup.add(makeStrutBetween('reel_foot_mount', [0, L.reelY, 0.008 * S], [0, L.reelY, L.reelZ - 0.014 * S], [0.014 * S, 0.012 * S], matMetal, { embed: 0.010 * S }));

        const sidePlateW = 0.022 * S;
        const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(sidePlateW, L.reelBodyH, L.reelBodyD, 0.014 * S, 2, 2.45));
        const sidePlateL = markNamedPart(makeMesh('reel_sideplate_l', sidePlateGeo, matBlank));
        sidePlateL.position.set(L.reelBodyW * 0.5 - sidePlateW * 0.42, L.reelY, L.reelZ);
        animGroup.add(sidePlateL);

        const sidePlateR = markNamedPart(makeMesh('reel_sideplate_r', sidePlateGeo, matBlank));
        sidePlateR.position.set(-(L.reelBodyW * 0.5 - sidePlateW * 0.42), L.reelY, L.reelZ);
        animGroup.add(sidePlateR);
        sidePlateGeo.dispose();

        const dialMat = makeCanvasDecal('mat_reel_drag_dial', (ctx2d, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const r = w * 0.46;
            ctx2d.fillStyle = pal.dark;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 10;
            ctx2d.stroke();
            for (let k = 0; k < 10; k++) {
                const ang = (k / 10) * Math.PI * 2;
                ctx2d.strokeStyle = k === 0 ? glowHex : '#DCE4EC';
                ctx2d.lineWidth = k === 0 ? 10 : 5;
                ctx2d.beginPath();
                ctx2d.moveTo(cx + Math.cos(ang) * r * 0.56, cy + Math.sin(ang) * r * 0.56);
                ctx2d.lineTo(cx + Math.cos(ang) * r * 0.84, cy + Math.sin(ang) * r * 0.84);
                ctx2d.stroke();
            }
            ctx2d.fillStyle = pal.metal;
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MAX', cx, cy, w * 0.52);
        }, { width: 256, height: 256, roughness: 0.26, metalness: 0.30, clipCircle: true });
        mountSurfaceDecal('reel_brake_dial', sidePlateL, dialMat, [L.reelBodyH * 0.62, L.reelBodyH * 0.62], { face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup });

        const bridgeTop = makeMesh('reel_frame_bridge_top', bakeConvexEdgeHighlight(makeRoundedBox(L.reelBodyW * 0.88, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4)), matMetal);
        bridgeTop.position.set(0, L.reelY + L.reelBodyH * 0.36, L.reelZ + 0.016 * S);
        animGroup.add(bridgeTop);

        const thumbBar = markNamedPart(makeMesh('reel_thumb_clutch', bakeConvexEdgeHighlight(makeRoundedBox(L.reelBodyW * 0.68, 0.014 * S, 0.020 * S, 0.005 * S, 2, 2.4)), matDark));
        thumbBar.position.set(0, L.reelY - L.reelBodyH * 0.34, L.reelZ + 0.022 * S);
        animGroup.add(thumbBar);

        const levelWindPos = [0, L.reelY + L.reelBodyH * 0.36, L.reelZ + 0.026 * S];
        const levelWindEye = makeMesh('reel_level_wind_eye', new THREE.TorusGeometry(0.008 * S, 0.003 * S, 6, 12), matMetal);
        levelWindEye.position.set(levelWindPos[0], levelWindPos[1], levelWindPos[2]);
        levelWindEye.rotation.x = Math.PI * 0.5;
        animGroup.add(levelWindEye);

        const spoolPivot = markNamedPart(mountPivotAtLocal('reel_spool_pivot', animGroup, [0, L.reelY, L.reelZ], {
            role: 'rotary_spool', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const spoolHalfW = L.reelBodyW * 0.30;
        const spoolGeo = makeLatheProfile([
            [0, -spoolHalfW],
            [L.rSpool * 1.05, -spoolHalfW],
            [L.rSpool * 1.05, -spoolHalfW + 0.005 * S],
            [L.rSpool * 0.88, -spoolHalfW + 0.006 * S],
            [L.rSpool * 0.88, spoolHalfW - 0.006 * S],
            [L.rSpool * 1.05, spoolHalfW - 0.005 * S],
            [L.rSpool * 1.05, spoolHalfW],
            [0, spoolHalfW]
        ], 16);
        const spoolMesh = makeMesh('reel_line_spool', spoolGeo, matWrap);
        spoolMesh.rotation.z = -Math.PI * 0.5;
        spoolPivot.add(spoolMesh);
        spoolGeo.dispose();

        const crankPivot = markNamedPart(mountPivotAtLocal('reel_crank_pivot', animGroup, [-(L.reelBodyW * 0.5 + 0.012 * S), L.reelY, L.reelZ - 0.006 * S], {
            role: 'rotary_crank', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const dragGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(5, 0.028 * S, 0.014 * S, 0.38), 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
        const dragStar = makeMesh('reel_star_drag', dragGeo, matMetal);
        dragStar.position.set(0.006 * S, 0, 0);
        crankPivot.add(dragStar);
        dragGeo.dispose();

        const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.010 * S, -0.048 * S], [0.010 * S, -0.048 * S],
            [0.013 * S, 0], [0.010 * S, 0.048 * S],
            [-0.010 * S, 0.048 * S], [-0.013 * S, 0]
        ], 0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.14);
        const crankArm = makeMesh('reel_crank_arm', armGeo, matMetal);
        crankArm.position.set(-0.008 * S, 0, 0);
        crankPivot.add(crankArm);
        armGeo.dispose();

        const knobGeo = makeLatheProfile([
            [0, -0.018 * S], [0.007 * S, -0.018 * S],
            [0.011 * S, -0.006 * S], [0.012 * S, 0.008 * S],
            [0.009 * S, 0.018 * S], [0, 0.018 * S]
        ], 12);
        for (const sy of [-1, 1]) {
            const knob = makeMesh(`reel_crank_knob_${sy > 0 ? 'top' : 'bot'}`, knobGeo, matCork);
            knob.position.set(-0.024 * S, sy * 0.040 * S, 0);
            knob.rotation.z = Math.PI * 0.5;
            crankPivot.add(knob);
        }
        knobGeo.dispose();

        // Stowed Chunky Vinyl Bobber clipped on Hook Keeper + Taut Braided Line through Guides
        const bobberCenter = [0, keeperPt.pos[1] - 0.022 * S, keeperPt.pos[2] + keeperPt.r + 0.024 * S];
        const bobberTopGeo = makeLatheProfile([
            [0, 0], [L.rBobber, 0], [L.rBobber * 0.92, L.rBobber * 0.48],
            [L.rBobber * 0.56, L.rBobber * 0.86], [0, L.rBobber]
        ], 14);
        const bobberTop = markNamedPart(makeMesh('rod_stowed_bobber_top', bobberTopGeo, matBobber));
        bobberTop.position.set(bobberCenter[0], bobberCenter[1], bobberCenter[2]);
        animGroup.add(bobberTop);
        bobberTopGeo.dispose();

        const bobberBotGeo = makeLatheProfile([
            [0, -L.rBobber], [L.rBobber * 0.56, -L.rBobber * 0.86],
            [L.rBobber * 0.92, -L.rBobber * 0.48], [L.rBobber, 0], [0, 0]
        ], 14);
        const bobberBot = makeMesh('rod_stowed_bobber_bot', bobberBotGeo, matCream);
        bobberBot.position.set(bobberCenter[0], bobberCenter[1], bobberCenter[2]);
        animGroup.add(bobberBot);
        bobberBotGeo.dispose();

        const bobberBandGeo = new THREE.TorusGeometry(L.rBobber * 0.98, 0.0036 * S, 6, 14);
        const bobberBand = makeMesh('rod_stowed_bobber_band', bobberBandGeo, matMetal);
        bobberBand.position.set(bobberCenter[0], bobberCenter[1], bobberCenter[2]);
        bobberBand.rotation.x = Math.PI * 0.5;
        animGroup.add(bobberBand);
        bobberBandGeo.dispose();

        animGroup.add(makeStrutBetween('rod_bobber_clip_pin', [0, keeperPt.pos[1], keeperPt.pos[2] + keeperPt.r + 0.011 * S], [bobberCenter[0], bobberCenter[1] + L.rBobber * 0.82, bobberCenter[2]], 0.0036 * S, matGlow, { embed: 0.005 * S }));

        const lineNodes = [levelWindPos, ...guideEyePositions, tipRingPos, [bobberCenter[0], bobberCenter[1] + L.rBobber, bobberCenter[2]]];
        for (let k = 0; k < lineNodes.length - 1; k++) {
            animGroup.add(makeStrutBetween(`rod_fishing_line_${k + 1}`, lineNodes[k], lineNodes[k + 1], 0.0018 * S, matLine, { embed: 0.003 * S, radialSeg: 6, shadow: false }));
        }
    }

    // Skinned Wrist Lanyard Tassel on Butt Cap D-Ring (<= 0.16m)
    const buttRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
    const buttRing = makeMesh('rod_butt_lanyard_ring', buttRingGeo, matMetal);
    buttRing.position.set(0, L.buttBotY - 0.008 * S, 0);
    animGroup.add(buttRing);
    buttRingGeo.dispose();

    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.buttBotY - 0.014 * S, 0], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
    }));
    const lanyard = makeSkinnedTube('rod_butt_lanyard', [
        [0, 0, 0], [0.008 * S, -0.065 * S, -0.008 * S], [0.012 * S, -0.132 * S, -0.014 * S]
    ], [0.010 * S, 0.014 * S, 0.007 * S], matWrap, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.35
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Hardware Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('grip_offhand', animGroup, [0, -0.195 * S, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('tip_fx', animGroup, [0, tipPt.pos[1] + 0.028 * S, tipPt.pos[2]], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_cast_rod_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}