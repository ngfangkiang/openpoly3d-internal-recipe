// Asset: message_glass_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'message_glass_bottle',
    name: 'Message Glass Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'quest_item', 'readable_message'],
    sceneTags: ['bottle', 'message', 'glass', 'scroll', 'nautical', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glassTint: { type: 'select', group: 'style', default: 'sea_green', options: ['sea_green', 'cobalt_blue', 'amber_aged'] },
        sealColor: { type: 'color', group: 'style', default: '' },
        bottleHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        hasRopeNetting: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sea-Drifted Message',
            values: { glassTint: 'sea_green', sealColor: '', bottleHeight: 0.36, hasRopeNetting: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Castaway Note',
            values: { glassTint: 'amber_aged', sealColor: '', bottleHeight: 0.28, hasRopeNetting: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Captain Tall Dispatch',
            values: { glassTint: 'cobalt_blue', sealColor: '#D4A24C', bottleHeight: 0.44, hasRopeNetting: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Bioluminescent Sea Bottle',
            values: { glassTint: 'sea_green', sealColor: '#00E5FF', bottleHeight: 0.36, hasRopeNetting: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Amber Bottle',
            values: { glassTint: 'amber_aged', sealColor: '#C93B4B', bottleHeight: 0.40, hasRopeNetting: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['pirate_compass_case', 'weathered_driftwood_chest', 'nautical_spyglass', 'coastal_beacon_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, registerStyleUpdater, mountPivotAtLocal, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glassTint = pick(options.glassTint, ['sea_green', 'cobalt_blue', 'amber_aged'], 'sea_green');
    const sealColor = typeof options.sealColor === 'string' ? options.sealColor.trim() : '';
    const bottleHeight = clamp(options.bottleHeight, 0.28, 0.44, 0.36);
    const hasRopeNetting = options.hasRopeNetting !== undefined ? Boolean(options.hasRopeNetting) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ glassTint, sealColor, bottleHeight, hasRopeNetting, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        sea_green: { glass: '#7FD8C8', seal: '#C93B4B', glow: '#00E5FF', brass: '#D4A24C', sand: '#E2C285' },
        cobalt_blue: { glass: '#6AA7F2', seal: '#D4A24C', glow: '#4DE8FF', brass: '#C8B07A', sand: '#DFC99B' },
        amber_aged: { glass: '#D8A35A', seal: '#A8323E', glow: '#FF9E2C', brass: '#B8873D', sand: '#CFA870' }
    };
    const pal = PALETTES[glassTint] || PALETTES.sea_green;
    const activeSealHex = resolveHex(sealColor, pal.seal);
    const activeGlowHex = resolveHex(sealColor, pal.glow);

    const L = strictLayout({
        S,
        totalH: bottleHeight * S,
        bodyH: bottleHeight * 0.72 * S,
        neckH: bottleHeight * 0.28 * S,
        rBase: 0.090 * S,
        rBelly: 0.118 * S,
        rShoulder: 0.104 * S,
        rNeck: 0.036 * S,
        rLip: 0.046 * S,
        sandH: 0.040 * S,
        rScroll: 0.026 * S,
        scrollLen: bottleHeight * 0.56 * S,
        corkProtrude: 0.046 * S,
        rPearl: 0.015 * S
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.40,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matCork = makeMat('mat_bottle_cork', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matParchment = makeMat('mat_scroll_parchment', 'cloth_accent', {
        color: '#F1E1BE',
        roughness: 0.80,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_wax_seal', 'organic_skin', {
        color: activeSealHex,
        roughness: 0.36,
        metalness: 0.04
    });
    const matRibbon = makeMat('mat_scroll_ribbon', 'cloth_accent', {
        color: activeSealHex,
        roughness: 0.66,
        metalness: 0.02,
        microKind: 'cloth'
    });
    const matSand = makeMat('mat_bottle_sand', 'stone_mineral', {
        color: pal.sand,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'stone'
    });
    const matShell = makeMat('mat_sea_shell', 'organic_skin', {
        color: '#F6E9D7',
        roughness: 0.44,
        metalness: 0.04
    });
    const matRope = makeMat('mat_nautical_rope', 'wood_natural', {
        color: '#B6915E',
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_nautical_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matPearlCore = makeMat('mat_pearl_core', 'emissive_core', {
        color: activeGlowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: activeGlowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: activeGlowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: activeGlowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matWaxEmblem = makeCanvasDecal('mat_wax_emblem_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.strokeStyle = '#F6DFB0';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx, cy + r * 0.58);
        ctx.moveTo(cx - r * 0.34, cy - r * 0.22);
        ctx.lineTo(cx + r * 0.34, cy - r * 0.22);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.12, r * 0.46, 0.18 * Math.PI, 0.82 * Math.PI);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.18 });

    const matTagDecal = makeCanvasDecal('mat_tag_script_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5434';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#4A311D';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('S.O.S.', w * 0.5, 76, w - 44);
        ctx.strokeStyle = '#6B482C';
        ctx.lineWidth = 5;
        for (let i = 0; i < 4; i++) {
            const ly = 112 + i * 28;
            ctx.beginPath();
            ctx.moveTo(36, ly);
            ctx.lineTo(w - 36 - (i === 3 ? 44 : 0), ly);
            ctx.stroke();
        }
    }, { size: 256, roughness: 0.78, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glassTint] || PALETTES.sea_green;
        const sHex = rHex(applied.sealColor, p.seal);
        const gHex = rHex(applied.sealColor, p.glow);
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_bottle_sand) matByName.mat_bottle_sand.color.set(p.sand);
        if (matByName.mat_nautical_brass) matByName.mat_nautical_brass.color.set(p.brass);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(sHex);
        if (matByName.mat_scroll_ribbon) matByName.mat_scroll_ribbon.color.set(sHex);
        if (matByName.mat_pearl_core) {
            matByName.mat_pearl_core.color.set(gHex);
            setDayEmissive(matByName.mat_pearl_core, gHex, 0.22);
            setNightEmissive(matByName.mat_pearl_core, gHex, 1.45);
        }
    });

    const outerPts = [
        [0, 0],
        [L.rBase * 0.88, 0],
        [L.rBase, 0.014 * S],
        [L.rBelly * 0.96, L.bodyH * 0.24],
        [L.rBelly, L.bodyH * 0.48],
        [L.rShoulder, L.bodyH * 0.76],
        [L.rNeck * 1.42, L.bodyH * 0.92],
        [L.rNeck, L.bodyH],
        [L.rNeck * 0.98, L.bodyH + L.neckH * 0.76],
        [L.rLip, L.bodyH + L.neckH * 0.90],
        [L.rLip, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH * 0.55]
    ];

    const evalOuterR = (y) => {
        if (y <= outerPts[1][1]) return outerPts[1][0];
        for (let i = 1; i < 11; i++) {
            const [r0, y0] = outerPts[i];
            const [r1, y1] = outerPts[i + 1];
            if (y >= y0 && y <= y1) {
                const t = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rNeck;
    };

    const glassGeo = makeLatheProfile(outerPts, 20);
    animGroup.add(markNamedPart(makeMesh('bottle_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const sandGeo = makeLatheProfile([
        [0, 0.014 * S],
        [L.rBase * 0.78, 0.014 * S],
        [evalOuterR(L.sandH) * 0.84, L.sandH * 0.86],
        [evalOuterR(L.sandH) * 0.74, L.sandH],
        [0, L.sandH + 0.005 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('bottle_sand_bed', sandGeo, matSand, false)));
    sandGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 11 });
    for (const [idx, px, pz, sc, ry] of [
        [1, -0.036 * S, 0.024 * S, 1.0, 0.5],
        [2, 0.016 * S, -0.034 * S, 0.82, 1.7]
    ]) {
        const peb = makeMesh(`bottle_pebble_${idx}`, pebbleGeo, matShell, false);
        peb.position.set(px, L.sandH + 0.001 * S, pz);
        peb.scale.setScalar(sc);
        peb.rotation.y = ry;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const shellGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0.004 * S], [0.012 * S, 0.012 * S], [0.005 * S, 0.018 * S], [0, 0.021 * S]
    ], 10, [1.2, 1.0, 0.72]);
    const shellMesh = makeMesh('bottle_sea_shell', shellGeo, matShell, false);
    shellMesh.position.set(-0.024 * S, L.sandH - 0.002 * S, -0.022 * S);
    shellMesh.rotation.set(0.35, 0.85, -0.25);
    animGroup.add(shellMesh);
    shellGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.028 * S, L.sandH + L.rPearl * 0.78, 0.026 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: {
            spinRpm: roleProfile.idleMotion?.spinRpm || 14,
            spinAxis: 'y',
            bobAmpMeters: 0.003 * S,
            bobHz: 0.9
        }
    });
    const pearlGeo = new THREE.SphereGeometry(L.rPearl, 12, 10);
    corePivot.add(markNamedPart(makeMesh('bottle_sea_pearl_core', pearlGeo, matPearlCore, false)));
    pearlGeo.dispose();

    const scrollGroup = makeGroup('scroll_assembly');
    scrollGroup.position.set(-0.004 * S, L.sandH + L.scrollLen * 0.49, 0.002 * S);
    scrollGroup.rotation.set(0.06, 0.18, -0.17);
    animGroup.add(scrollGroup);

    const halfSL = L.scrollLen * 0.5;
    const scrollGeo = makeLatheProfile([
        [0, -halfSL + 0.012 * S],
        [L.rScroll * 0.52, -halfSL + 0.010 * S],
        [L.rScroll * 0.88, -halfSL],
        [L.rScroll * 1.04, -halfSL + 0.010 * S],
        [L.rScroll * 0.98, 0],
        [L.rScroll * 1.05, halfSL - 0.010 * S],
        [L.rScroll * 0.88, halfSL],
        [L.rScroll * 0.52, halfSL - 0.010 * S],
        [0, halfSL - 0.012 * S]
    ], 16);
    scrollGroup.add(markNamedPart(makeMesh('scroll_parchment_body', scrollGeo, matParchment, false)));
    scrollGeo.dispose();

    const flapGeo = makeRoundedBox(0.009 * S, L.scrollLen * 0.92, 0.016 * S, 0.003 * S, 1, 2.4);
    const flapMesh = makeMesh('scroll_outer_flap', flapGeo, matParchment, false);
    flapMesh.position.set(L.rScroll * 0.92, 0, 0.008 * S);
    flapMesh.rotation.y = 0.25;
    scrollGroup.add(flapMesh);
    flapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [L.rScroll * 0.96, -0.012 * S],
        [L.rScroll * 1.16, -0.010 * S],
        [L.rScroll * 1.16, 0.010 * S],
        [L.rScroll * 0.96, 0.012 * S]
    ], 14);
    scrollGroup.add(makeMesh('scroll_ribbon_band', bandGeo, matRibbon, false));
    bandGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const tailGeo = makeTaperedTube([
            [0, -0.002 * S, L.rScroll * 1.12],
            [sgn * 0.014 * S, -0.022 * S, L.rScroll * 1.18],
            [sgn * 0.022 * S, -0.044 * S, L.rScroll * 1.06]
        ], [0.0045 * S, 0.004 * S, 0.003 * S], 8, 6, { profile: 'ribbon', aspect: 0.45 });
        scrollGroup.add(makeMesh(`scroll_ribbon_tail_${side}`, tailGeo, matRibbon, false));
        tailGeo.dispose();
    }

    const scrollSealGeo = makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.013 * S, 0.005 * S], [0.009 * S, 0.007 * S], [0, 0.007 * S]
    ], 12);
    const scrollSealMesh = makeMesh('scroll_wax_seal', scrollSealGeo, matWax, false);
    scrollSealMesh.position.set(0, 0, L.rScroll * 1.10);
    scrollSealMesh.rotation.x = Math.PI * 0.5;
    scrollGroup.add(scrollSealMesh);
    scrollSealGeo.dispose();

    const neckTopY = L.bodyH + L.neckH;
    const corkTopY = neckTopY + L.corkProtrude;
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.40],
        [L.rNeck * 0.78, L.bodyH + L.neckH * 0.40],
        [L.rNeck * 0.94, neckTopY - 0.004 * S],
        [L.rNeck * 1.08, corkTopY - 0.006 * S],
        [L.rNeck * 0.96, corkTopY],
        [0, corkTopY + 0.003 * S]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('bottle_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const waxCapGeo = makeLatheProfile([
        [0, corkTopY - 0.010 * S],
        [L.rNeck * 1.04, corkTopY - 0.010 * S],
        [L.rNeck * 1.14, corkTopY - 0.002 * S],
        [L.rNeck * 1.08, corkTopY + 0.008 * S],
        [0, corkTopY + 0.009 * S]
    ], 14);
    const waxCapMesh = markNamedPart(makeMesh('bottle_wax_cap', waxCapGeo, matWax));
    animGroup.add(waxCapMesh);
    waxCapGeo.dispose();

    mountSurfaceDecal('bottle_wax_top_emblem_decal', waxCapMesh, matWaxEmblem, [L.rNeck * 1.55, L.rNeck * 1.55], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S
    });

    for (const [idx, ang, dropLen] of [
        [1, 0.35, 0.036 * S],
        [2, 2.35, 0.028 * S],
        [3, -1.65, 0.032 * S]
    ]) {
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rTop = L.rNeck * 1.08;
        const dripGeo = makeTaperedTube([
            [c * rTop, corkTopY - 0.002 * S, s * rTop],
            [c * (rTop + 0.005 * S), corkTopY - dropLen * 0.55, s * (rTop + 0.005 * S)],
            [c * (rTop + 0.004 * S), corkTopY - dropLen, s * (rTop + 0.004 * S)]
        ], [0.006 * S, 0.005 * S, 0.007 * S], 8, 6);
        animGroup.add(makeMesh(`bottle_wax_drip_${idx}`, dripGeo, matWax));
        dripGeo.dispose();
    }

    const neckCollarY = L.bodyH + 0.008 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, neckCollarY],
        [L.rNeck * 1.24, neckCollarY + 0.004 * S],
        [L.rNeck * 1.24, neckCollarY + 0.026 * S],
        [L.rNeck * 0.98, neckCollarY + 0.030 * S]
    ], 16));
    animGroup.add(makeMesh('bottle_neck_brass_ring', collarGeo, matBrass));
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const riv = makeMesh(`bottle_neck_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(a) * L.rNeck * 1.24, neckCollarY + 0.015 * S, Math.sin(a) * L.rNeck * 1.24);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const twineGeo = wrapRibbonOnSurface(
        (y) => evalOuterR(y) + 0.004 * S,
        neckCollarY + 0.028 * S,
        neckTopY - 0.014 * S,
        { turns: 2.5, samples: 28, thickness: 0.005 * S, width: 0.007 * S, embed: 0.001 * S, profile: 'round' }
    );
    animGroup.add(makeMesh('bottle_neck_twine', twineGeo, matRope));
    twineGeo.dispose();

    const charmY = L.bodyH * 0.86;
    const charmR = evalOuterR(charmY) + 0.009 * S;
    const charmCordGeo = makeTaperedTube([
        [0, neckCollarY + 0.032 * S, L.rNeck * 1.18],
        [0, L.bodyH * 0.94, evalOuterR(L.bodyH * 0.94) + 0.008 * S],
        [0, charmY, charmR]
    ], 0.003 * S, 8, 6);
    animGroup.add(makeMesh('bottle_shoulder_cord', charmCordGeo, matRope));
    charmCordGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.016 * S, 0.005 * S], [0.012 * S, 0.008 * S], [0, 0.008 * S]
    ], 12));
    const charmMesh = makeMesh('bottle_shoulder_wax_charm', charmGeo, matWax);
    charmMesh.position.set(0, charmY, charmR);
    charmMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(charmMesh);
    charmGeo.dispose();

    if (hasRopeNetting) {
        const footRopeGeo = makeLatheProfile([
            [0, 0],
            [L.rBase + 0.010 * S, 0],
            [L.rBase + 0.012 * S, 0.018 * S],
            [L.rBase - 0.004 * S, 0.020 * S],
            [0, 0.008 * S]
        ], 18);
        animGroup.add(makeMesh('bottle_rope_base_ring', footRopeGeo, matRope));
        footRopeGeo.dispose();

        const bellyBandY = L.bodyH * 0.48;
        const rBellyBand = evalOuterR(bellyBandY) + 0.007 * S;
        const bellyRingGeo = makeLatheProfile([
            [rBellyBand - 0.004 * S, bellyBandY - 0.008 * S],
            [rBellyBand + 0.006 * S, bellyBandY - 0.005 * S],
            [rBellyBand + 0.006 * S, bellyBandY + 0.005 * S],
            [rBellyBand - 0.004 * S, bellyBandY + 0.008 * S]
        ], 20);
        animGroup.add(makeMesh('bottle_rope_belly_ring', bellyRingGeo, matRope));
        bellyRingGeo.dispose();

        const knotGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.014 * S + (k / 8) * (neckCollarY + 0.012 * S - 0.014 * S);
                const r = evalOuterR(y) + 0.0075 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0055 * S, 12, 6);
            animGroup.add(makeMesh(`bottle_rope_rib_${i + 1}`, ribGeo, matRope));
            ribGeo.dispose();

            const knot = makeMesh(`bottle_rope_knot_${i + 1}`, knotGeo, matBrass);
            knot.position.set(c * (rBellyBand + 0.004 * S), bellyBandY, s * (rBellyBand + 0.004 * S));
            animGroup.add(knot);
        }
        knotGeo.dispose();

        const tagAng = -0.32;
        const tagCos = Math.cos(tagAng);
        const tagSin = Math.sin(tagAng);
        const tagW = 0.044 * S;
        const tagH = 0.064 * S;
        const tagD = 0.007 * S;
        const tagCenterY = L.bodyH * 0.56;
        let maxSpanR = 0;
        for (let k = 0; k <= 6; k++) {
            const sy = (tagCenterY - tagH * 0.5) + (k / 6) * tagH;
            maxSpanR = Math.max(maxSpanR, evalOuterR(sy));
        }
        const tagR = maxSpanR + 0.012 * S;
        const tagX = tagSin * tagR;
        const tagZ = tagCos * tagR;

        const tagCordGeo = makeTaperedTube([
            [tagSin * (L.rNeck * 1.18), neckCollarY + 0.036 * S, tagCos * (L.rNeck * 1.18)],
            [tagSin * (evalOuterR(L.bodyH * 0.85) + 0.014 * S), L.bodyH * 0.85, tagCos * (evalOuterR(L.bodyH * 0.85) + 0.014 * S)],
            [tagX, tagCenterY + tagH * 0.48, tagZ]
        ], 0.0028 * S, 8, 6);
        animGroup.add(makeMesh('bottle_tag_cord', tagCordGeo, matRope));
        tagCordGeo.dispose();

        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('bottle_hanging_tag', tagGeo, matParchment));
        tagMesh.position.set(tagX, tagCenterY, tagZ);
        tagMesh.rotation.y = tagAng;
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('bottle_tag_decal', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.86], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045 * S
        });

        const eyeletGeo = new THREE.TorusGeometry(0.005 * S, 0.0018 * S, 6, 10);
        const eyeletMesh = makeMesh('bottle_tag_eyelet', eyeletGeo, matBrass);
        eyeletMesh.position.set(tagX, tagCenterY + tagH * 0.44, tagZ + tagCos * 0.002 * S);
        eyeletMesh.rotation.y = tagAng;
        animGroup.add(eyeletMesh);
        eyeletGeo.dispose();

        const loopGeo = makeTaperedTube([
            [-L.rNeck * 1.20, neckCollarY + 0.022 * S, -L.rNeck * 0.65],
            [-L.rNeck * 2.05, neckCollarY + 0.048 * S, -L.rNeck * 1.25],
            [-L.rNeck * 1.60, neckCollarY + 0.082 * S, -L.rNeck * 1.40],
            [-L.rNeck * 0.85, neckCollarY + 0.060 * S, -L.rNeck * 1.15]
        ], 0.005 * S, 12, 6);
        animGroup.add(makeMesh('bottle_carry_loop', loopGeo, matRope));
        loopGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_message_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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