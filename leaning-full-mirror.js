// Asset: leaning_full_mirror | Pack: interior | OpenPoly3D V1.0 Recipe
// Full-length leaning floor mirror with arched/rectangular/crest hardwood frame, recessed glass, rear folding easel, and sliding base valet tray.

export const meta = {
    id: 'leaning_full_mirror',
    name: 'Leaning Full Mirror',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['full_length_mirror', 'openable_drawer', 'foldable_easel', 'coat_peg_hang'],
    sceneTags: ['mirror', 'furniture', 'interior', 'bedroom', 'dressing', 'wood', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'oak_cream', 'espresso_gold', 'sage_birch'] },
        frameStyle: { type: 'select', group: 'structure', default: 'arched', options: ['arched', 'rectangular', 'vintage_crest'] },
        widthSpan: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.92, step: 0.06 },
        hasVanityLights: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Arched Mirror', values: { colorway: 'walnut_brass', frameStyle: 'arched', widthSpan: 0.72, hasVanityLights: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Studio Mirror', values: { colorway: 'sage_birch', frameStyle: 'rectangular', widthSpan: 0.56, hasVanityLights: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Vintage Crest', values: { colorway: 'espresso_gold', frameStyle: 'vintage_crest', widthSpan: 0.92, hasVanityLights: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Vanity Glow', values: { colorway: 'walnut_brass', frameStyle: 'arched', widthSpan: 0.78, hasVanityLights: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oak Architectural', values: { colorway: 'oak_cream', frameStyle: 'rectangular', widthSpan: 0.84, hasVanityLights: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['upholstered_vanity_stool', 'artisan_wardrobe_cabinet', 'brass_coat_rack_stand', 'woven_bedroom_rug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'oak_cream', 'espresso_gold', 'sage_birch'], 'walnut_brass');
    const frameStyle = pick(options.frameStyle, ['arched', 'rectangular', 'vintage_crest'], 'arched');
    const widthSpan = clamp(options.widthSpan, 0.56, 0.92, 0.72);
    const hasVanityLights = options.hasVanityLights !== undefined ? Boolean(options.hasVanityLights) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, frameStyle, widthSpan, hasVanityLights, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7A4F2B', woodDark: '#59361B', brass: '#D4A24C', iron: '#3A414A', felt: '#465A52', glass: '#D8EAF6', glow: '#FFB85C' },
        oak_cream: { wood: '#C99E67', woodDark: '#9A7445', brass: '#D8C194', iron: '#4A5260', felt: '#7E9A84', glass: '#E2F0FA', glow: '#FFF0B8' },
        espresso_gold: { wood: '#4A301F', woodDark: '#311E13', brass: '#D4A24C', iron: '#2A2E36', felt: '#A84E43', glass: '#D4E4F2', glow: '#FF9E2C' },
        sage_birch: { wood: '#D8B98E', woodDark: '#5E7E6A', brass: '#B8C4D0', iron: '#3E4652', felt: '#5E7E6A', glass: '#E4F4FC', glow: '#C4F0FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;

    const leanRad = 0.148;
    const easelOpenRad = 0.24;
    const mirrorH = 1.66 * S;
    const plinthH = 0.082 * S;
    const mirrorBotY = plinthH - 0.010 * S;
    const mirrorBotZ = 0.055 * S;
    const easelPivotHeightAlong = mirrorH * 0.72;
    const easelPivotY = mirrorBotY + easelPivotHeightAlong * Math.cos(leanRad);
    const easelPivotZ = mirrorBotZ - easelPivotHeightAlong * Math.sin(leanRad) - 0.032 * S;
    const easelLegLen = (easelPivotY - 0.012 * S) / Math.cos(easelOpenRad);

    const L = strictLayout({
        S,
        frameW: widthSpan * S,
        frameH: mirrorH,
        frameD: 0.056 * S,
        moldingW: 0.062 * S,
        plinthW: widthSpan * S + 0.04 * S,
        plinthH,
        plinthD: 0.26 * S,
        drawerW: Math.max(0.32 * S, widthSpan * S - 0.14 * S),
        drawerH: 0.048 * S,
        drawerD: 0.19 * S,
        drawerStroke: 0.14 * S,
        mirrorBotY,
        mirrorBotZ,
        leanRad,
        easelPivotY,
        easelPivotZ,
        easelOpenRad,
        easelLegLen,
        easelFootZ: easelPivotZ - easelLegLen * Math.sin(easelOpenRad),
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_mirror_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02 });
    const matWoodDark = makeMat('mat_mirror_back', 'secondary_trim', { color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matBrass = makeMat('mat_mirror_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matIron = makeMat('mat_mirror_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82 });
    const matFelt = makeMat('mat_mirror_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matRubber = makeMat('mat_mirror_rubber', 'secondary_trim', { color: '#2B2F36', roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_mirror_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.44, hdrMetalness: 0.92,
        clearcoat: 0.90, clearcoatRoughness: 0.06, hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.04
    });
    const matGlow = makeMat('mat_mirror_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const sheenDecalMat = makeCanvasDecal('mat_mirror_sheen_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0.0, 'rgba(255,255,255,0.0)');
        grad.addColorStop(0.24, 'rgba(255,255,255,0.34)');
        grad.addColorStop(0.32, 'rgba(255,255,255,0.08)');
        grad.addColorStop(0.46, 'rgba(255,255,255,0.22)');
        grad.addColorStop(0.54, 'rgba(255,255,255,0.0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = Math.max(4, w * 0.015);
        ctx.strokeRect(w * 0.04, h * 0.03, w * 0.92, h * 0.94);
    }, { width: 256, height: 512, roughness: 0.10, metalness: 0.15, transparent: true });

    const plaqueDecalMat = makeCanvasDecal('mat_mirror_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2B1A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5E6C4';
        ctx.font = 'bold 28px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ATELIER MIROIR', w * 0.5, h * 0.38, w * 0.82);
        ctx.font = '18px sans-serif';
        ctx.fillStyle = '#D4A24C';
        ctx.fillText('NO. 1894 · SOLID TIMBER', w * 0.5, h * 0.68, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        if (matByName.mat_mirror_wood) matByName.mat_mirror_wood.color.set(p.wood);
        if (matByName.mat_mirror_back) matByName.mat_mirror_back.color.set(p.woodDark);
        if (matByName.mat_mirror_brass) matByName.mat_mirror_brass.color.set(p.brass);
        if (matByName.mat_mirror_iron) matByName.mat_mirror_iron.color.set(p.iron);
        if (matByName.mat_mirror_felt) matByName.mat_mirror_felt.color.set(p.felt);
        if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.glass);
        if (matByName.mat_mirror_glow) {
            matByName.mat_mirror_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_mirror_glow, p.glow, 0.20);
            setNightEmissive(matByName.mat_mirror_glow, p.glow, 1.45);
        }
    });

    // Helper inside buildAsset: generates 2D arched or rectangular contours (CCW outer, CW hole)
    const makeProfilePts = (halfW, botY, topY, isArched, cw = false) => {
        const pts = [];
        if (isArched) {
            const springY = topY - halfW;
            const segs = 16;
            pts.push([-halfW, botY]);
            pts.push([halfW, botY]);
            pts.push([halfW, springY]);
            for (let i = 1; i < segs; i++) {
                const a = (i / segs) * Math.PI;
                pts.push([Math.cos(a) * halfW, springY + Math.sin(a) * halfW]);
            }
            pts.push([-halfW, springY]);
        } else {
            pts.push([-halfW, botY], [halfW, botY], [halfW, topY], [-halfW, topY]);
        }
        return cw ? pts.reverse() : pts;
    };

    // 1. Weighted Base Plinth & Floor Feet (y = 0..plinthH)
    const plinthHousing = markNamedPart(makeMesh(
        'mirror_base_plinth',
        makeRecessedPanel(L.plinthW, L.plinthH - 0.012 * S, L.plinthD, 0.018 * S, L.drawerD * 0.92, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    plinthHousing.position.set(0, 0.012 * S + (L.plinthH - 0.012 * S) * 0.5, 0);
    animGroup.add(plinthHousing);

    const cradleLip = makeMesh('mirror_base_cradle_lip', makeRoundedBox(L.frameW + 0.02 * S, 0.022 * S, 0.032 * S, 0.006 * S, 2, 2.5), matBrass);
    cradleLip.position.set(0, L.plinthH + 0.006 * S, L.mirrorBotZ + 0.042 * S);
    animGroup.add(cradleLip);

    const footGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]], 10);
    const padGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.005 * S], [0, 0.005 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.plinthW * 0.5 - 0.055 * S);
            const fz = sz * (L.plinthD * 0.5 - 0.045 * S);
            const foot = makeMesh(`mirror_plinth_foot_${tag}`, footGeo, matBrass);
            foot.position.set(fx, 0.004 * S, fz);
            const pad = makeMesh(`mirror_plinth_pad_${tag}`, padGeo, matRubber);
            pad.position.set(fx, 0, fz);
            animGroup.add(foot, pad);
        }
    }
    footGeo.dispose();
    padGeo.dispose();

    // 2. Sliding Base Valet Tray Drawer (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, 0.012 * S + (L.plinthH - 0.012 * S) * 0.5, L.plinthD * 0.5 - 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh(
        'mirror_valet_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.72, 0.004 * S, { upAxis: '+y' }),
        matWoodDark
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFelt = makeMesh('mirror_valet_felt_liner', makeRoundedBox(L.drawerW - 0.032 * S, 0.006 * S, L.drawerD - 0.032 * S, 0.002 * S, 1, 2.5), matFelt);
    drawerFelt.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
    const drawerFront = makeMesh('mirror_valet_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('mirror_valet_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, 0.022 * S);
    drawerOff.add(drawerBox, drawerFelt, drawerFront, drawerPull);

    // 3. Tilted Full-Length Mirror Assembly
    const mirrorTiltGroup = makeGroup('mirror_tilt_group');
    mirrorTiltGroup.position.set(0, L.mirrorBotY, L.mirrorBotZ);
    mirrorTiltGroup.rotation.x = -L.leanRad;
    animGroup.add(mirrorTiltGroup);

    const isArched = frameStyle !== 'rectangular';
    const outerHalfW = L.frameW * 0.5;
    const innerHalfW = outerHalfW - L.moldingW;
    const innerBotY = L.moldingW;
    const innerTopY = L.frameH - L.moldingW;

    const frameOuterPts = makeProfilePts(outerHalfW, 0, L.frameH, isArched, false);
    const frameInnerHole = makeProfilePts(innerHalfW, innerBotY, innerTopY, isArched, true);
    const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameOuterPts, L.frameD, 0.012 * S, {
        axis: 'z', bevelDepth: 0.010 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14, holes: [frameInnerHole]
    }));
    frameGeo.computeBoundingBox();
    const frameMinZ = frameGeo.boundingBox.min.z;
    const frameMaxZ = frameGeo.boundingBox.max.z;
    const frameMidZ = (frameMinZ + frameMaxZ) * 0.5;

    const frameMesh = markNamedPart(makeMesh('mirror_main_frame', frameGeo, matWood));
    mirrorTiltGroup.add(frameMesh);

    // Inner brass inlay trim ring recessed cleanly inside frame aperture
    const trimOuterPts = makeProfilePts(innerHalfW + 0.009 * S, innerBotY - 0.009 * S, innerTopY + 0.009 * S, isArched, false);
    const trimInnerHole = makeProfilePts(innerHalfW - 0.007 * S, innerBotY + 0.007 * S, innerTopY - 0.007 * S, isArched, true);
    const trimGeo = makeBeveledExtrude(trimOuterPts, 0.012 * S, 0.003 * S, {
        axis: 'z', bevelDepth: 0.003 * S, bevelSegments: 1, smoothBevel: true, holes: [trimInnerHole]
    });
    const innerTrim = markNamedPart(makeMesh('mirror_inner_brass_trim', trimGeo, matBrass));
    innerTrim.position.z = frameMidZ + 0.004 * S;
    mirrorTiltGroup.add(innerTrim);

    // Reflective Mirror Glass Pane + Studio Sheen Decal
    const glassPts = makeProfilePts(innerHalfW + 0.005 * S, innerBotY - 0.005 * S, innerTopY + 0.005 * S, isArched, false);
    const glassGeo = makeBeveledExtrude(glassPts, 0.008 * S, 0.0015 * S, { axis: 'z', bevelDepth: 0.001 * S, bevelSegments: 1 });
    const glassMesh = markNamedPart(makeMesh('mirror_glass_pane', glassGeo, matGlass));
    glassMesh.position.z = frameMidZ - 0.006 * S;
    mirrorTiltGroup.add(glassMesh);

    const rectGlassH = isArched ? (innerTopY - innerHalfW - innerBotY) : (innerTopY - innerBotY);
    mountSurfaceDecal('mirror_glass_sheen', glassMesh, sheenDecalMat, [innerHalfW * 1.72, rectGlassH * 0.88], {
        face: '+z', surfaceOffset: 0.0035, offsetUV: [0, isArched ? -innerHalfW * 0.42 : 0], conformToSurface: 'auto'
    });

    // Rear Wood-Paneled Backing Board, Turn-Buttons, D-Rings & Maker's Plaque (BACK 3/4 polish)
    const backW = L.frameW - L.moldingW * 1.15;
    const backH = isArched ? (L.frameH - outerHalfW - L.moldingW * 0.5) : (L.frameH - L.moldingW * 1.15);
    const backPanel = markNamedPart(makeMesh(
        'mirror_rear_backing_panel',
        makeRecessedPanel(backW, backH, 0.018 * S, 0.032 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    backPanel.position.set(0, L.moldingW * 0.55 + backH * 0.5, frameMinZ + 0.004 * S);
    mirrorTiltGroup.add(backPanel);

    if (isArched) {
        const backArchPts = makeProfilePts(innerHalfW + 0.012 * S, innerTopY - innerHalfW - 0.04 * S, innerTopY + 0.012 * S, true, false);
        const backArchGeo = makeBeveledExtrude(backArchPts, 0.014 * S, 0.002 * S, { axis: 'z', bevelDepth: 0.002 * S, bevelSegments: 1 });
        const backArch = makeMesh('mirror_rear_arch_back', backArchGeo, matWoodDark);
        backArch.position.z = frameMinZ - 0.002 * S;
        mirrorTiltGroup.add(backArch);
    }

    const plaqueBase = makeMesh('mirror_rear_plaque_frame', makeRoundedBox(0.14 * S, 0.065 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    plaqueBase.position.set(0, L.moldingW + backH * 0.24, frameMinZ - 0.008 * S);
    mirrorTiltGroup.add(plaqueBase);
    mountSurfaceDecal('mirror_rear_plaque_text', plaqueBase, plaqueDecalMat, [0.125 * S, 0.052 * S], { face: '-z', surfaceOffset: 0.0035 });

    const btnGeo = makeRoundedBox(0.028 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5);
    for (const [idx, by] of [0.22, 0.54].entries()) {
        for (const sx of [-1, 1]) {
            const btn = makeMesh(`mirror_rear_clip_${idx}_${sx > 0 ? 'l' : 'r'}`, btnGeo, matIron);
            btn.position.set(sx * (backW * 0.5 - 0.006 * S), L.moldingW + backH * by, frameMinZ - 0.004 * S);
            btn.rotation.z = sx * 0.22;
            mirrorTiltGroup.add(btn);
        }
    }
    btnGeo.dispose();

    // Style-specific Frame Hardware & Silhouettes
    if (frameStyle === 'rectangular') {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, L.frameD + 0.012 * S, 0.008 * S, 2, 2.5));
        for (const sx of [-1, 1]) {
            for (const sy of [0, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sy ? 't' : 'b'}`;
                const brk = makeMesh(`mirror_corner_bracket_${tag}`, bracketGeo, matBrass);
                brk.position.set(sx * (outerHalfW - 0.028 * S), sy ? L.frameH - 0.028 * S : 0.028 * S, frameMidZ);
                mirrorTiltGroup.add(brk);
            }
        }
        bracketGeo.dispose();
    } else if (frameStyle === 'arched') {
        const keystone = markNamedPart(makeMesh('mirror_arch_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.076 * S, L.frameD + 0.014 * S, 0.010 * S, 2, 2.4, 1.18)), matBrass));
        keystone.position.set(0, L.frameH - 0.024 * S, frameMidZ);
        mirrorTiltGroup.add(keystone);
    } else if (frameStyle === 'vintage_crest') {
        const crestPts = [
            [-0.14 * S, 0], [0.14 * S, 0], [0.11 * S, 0.065 * S], [0.055 * S, 0.115 * S],
            [0, 0.145 * S], [-0.055 * S, 0.115 * S], [-0.11 * S, 0.065 * S]
        ];
        const crest = markNamedPart(makeMesh('mirror_vintage_crest', bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.036 * S, 0.008 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true })), matBrass));
        crest.position.set(0, L.frameH - 0.018 * S, frameMidZ - 0.018 * S);
        const crestGem = makeMesh('mirror_crest_medallion', makeLatheProfile([[0, 0], [0.026 * S, 0.006 * S], [0.022 * S, 0.018 * S], [0, 0.022 * S]], 12), matWood);
        crestGem.rotation.x = Math.PI * 0.5;
        crestGem.position.set(0, L.frameH + 0.048 * S, frameMaxZ + 0.002 * S);
        mirrorTiltGroup.add(crest, crestGem);

        const finialGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.014 * S, 0.032 * S], [0.024 * S, 0.058 * S], [0.010 * S, 0.088 * S], [0, 0.105 * S]], 10);
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`mirror_crest_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sx * (outerHalfW - 0.030 * S), L.frameH - outerHalfW + 0.02 * S, frameMidZ);
            fin.rotation.z = -sx * 0.14;
            mirrorTiltGroup.add(fin);
        }
        finialGeo.dispose();
    }

    // 4. Asymmetric Side Coat Pegs & Brass Scarf Ring (+X side for natural visual asymmetry)
    const pegGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.011 * S, 0.032 * S], [0.019 * S, 0.054 * S], [0.016 * S, 0.068 * S], [0, 0.072 * S]], 10);
    for (const [idx, py] of [0.76, 0.64].entries()) {
        const peg = markNamedPart(makeMesh(`mirror_side_peg_${idx + 1}`, pegGeo, matBrass));
        peg.position.set(outerHalfW - 0.006 * S, L.frameH * py, frameMidZ);
        peg.rotation.z = -Math.PI * 0.5;
        mirrorTiltGroup.add(peg);
    }
    pegGeo.dispose();

    const scarfDrape = makeMesh('mirror_side_scarf_accent', makeRoundedBox(0.036 * S, 0.24 * S, 0.028 * S, 0.012 * S, 2, 2.2, 0.85), matFelt);
    scarfDrape.position.set(outerHalfW + 0.032 * S, L.frameH * 0.64 - 0.11 * S, frameMidZ);
    scarfDrape.rotation.z = 0.05;
    mirrorTiltGroup.add(scarfDrape);

    // 5. Optional Vanity LED Halo Bulbs (hasVanityLights structure knob)
    if (hasVanityLights) {
        const collarGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.015 * S, 0.014 * S], [0.012 * S, 0.018 * S], [0, 0.018 * S]], 10);
        const bulbGeo = new THREE.SphereGeometry(0.017 * S, 10, 8);
        const bulbPositions = [];
        const bulbOffset = L.moldingW * 0.50;
        const sideX = outerHalfW - bulbOffset;
        const sideStartY = L.frameH * 0.36;
        const sideEndY = isArched ? (L.frameH - outerHalfW) : (L.frameH - bulbOffset);
        for (let i = 0; i < 3; i++) {
            const t = i / 2;
            const by = sideStartY + (sideEndY - sideStartY) * t;
            bulbPositions.push([-sideX, by], [sideX, by]);
        }
        if (isArched) {
            const archR = outerHalfW - bulbOffset;
            const springY = L.frameH - outerHalfW;
            for (const deg of [42, 90, 138]) {
                const rad = deg * Math.PI / 180;
                bulbPositions.push([Math.cos(rad) * archR, springY + Math.sin(rad) * archR]);
            }
        } else {
            const topY = L.frameH - bulbOffset;
            bulbPositions.push([-sideX * 0.45, topY], [0, topY], [sideX * 0.45, topY]);
        }
        bulbPositions.forEach(([bx, by], idx) => {
            const col = makeMesh(`mirror_bulb_collar_${idx + 1}`, collarGeo, matBrass);
            col.rotation.x = Math.PI * 0.5;
            col.position.set(bx, by, frameMaxZ - 0.004 * S);
            const bulb = makeMesh(`mirror_vanity_bulb_${idx + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(bx, by, frameMaxZ + 0.022 * S);
            mirrorTiltGroup.add(col, bulb);
        });
        collarGeo.dispose();
        bulbGeo.dispose();
    }

    // 6. Hinged Rear A-Frame Folding Easel Stand (easel_pivot at upper-rear Z <= 0)
    const easelW = L.frameW * 0.68;
    const easelPivot = markNamedPart(mountPivotAtLocal('easel_pivot', animGroup, [0, L.easelPivotY, L.easelPivotZ], {
        role: 'easel_stand', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-14, 12] }, defaultOpenRatio: 0
    }));
    const easelOff = makeOffsetGroup(easelPivot, 'easel_angle_offset', { rot: [L.easelOpenRad, 0, 0] });

    const hingeBar = markNamedPart(makeMesh('mirror_easel_hinge_bar', makeRoundedBox(easelW + 0.03 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass));
    hingeBar.position.set(0, 0, 0);
    easelOff.add(hingeBar);

    const easelFootGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.016 * S], [0, 0.016 * S]], 8);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const legX = sx * (easelW * 0.5 - 0.016 * S);
        const leg = markNamedPart(makeMesh(`mirror_easel_leg_${tag}`, makeRoundedBox(0.030 * S, L.easelLegLen, 0.026 * S, 0.007 * S, 2, 2.5), matWoodDark));
        leg.position.set(legX, -L.easelLegLen * 0.5, 0);
        const eFoot = makeMesh(`mirror_easel_foot_${tag}`, easelFootGeo, matRubber);
        eFoot.position.set(legX, -L.easelLegLen - 0.010 * S, 0);
        easelOff.add(leg, eFoot);
    }
    easelFootGeo.dispose();

    const crossBar = makeMesh('mirror_easel_crossbar', makeRoundedBox(easelW - 0.02 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.5), matWoodDark);
    crossBar.position.set(0, -L.easelLegLen * 0.68, 0);
    easelOff.add(crossBar);

    // Twin brass stay struts linking rear mirror frame to easel legs
    const stayH = L.mirrorBotY + (L.frameH * 0.28) * Math.cos(L.leanRad);
    const stayFrontZ = L.mirrorBotZ - (L.frameH * 0.28) * Math.sin(L.leanRad) - 0.024 * S;
    const stayEaselDist = (L.easelPivotY - stayH) / Math.cos(L.easelOpenRad);
    const stayRearZ = L.easelPivotZ - stayEaselDist * Math.sin(L.easelOpenRad);
    for (const sx of [-1, 1]) {
        const sxPos = sx * (easelW * 0.5 - 0.016 * S);
        makeStrutBetween(
            `mirror_easel_stay_${sx > 0 ? 'l' : 'r'}`,
            [sxPos, stayH, stayFrontZ],
            [sxPos, stayH, stayRearZ],
            0.007 * S, matBrass, { parent: animGroup, embed: 0.014 * S }
        );
    }

    // 7. Standard Sockets & Analytical Colliders (OBB for tilted mirror + AABB for base)
    addSocket('interior_socket', drawerOff, [0, -0.010 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('tabletop_center', animGroup, [0, L.plinthH, L.plinthD * 0.25], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('slot_1', mirrorTiltGroup, [outerHalfW + 0.055 * S, L.frameH * 0.76, frameMidZ], [0, Math.PI * 0.5, 0], { accepts: ['hat', 'prop_small'] });

    addCollider({
        name: 'col_mirror_frame',
        type: 'box',
        parentNode: mirrorTiltGroup,
        center: [0, L.frameH * 0.5, frameMidZ],
        halfExtents: [L.frameW * 0.5, L.frameH * 0.5, L.frameD * 0.55],
        layer: 'prop'
    });
    addAutoCollider([plinthHousing, easelOff], { name: 'col_mirror_footprint', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}