// Asset: message_in_a_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center
// Blueprint: G2 sea-glass drift bottle, sand bed, tilted parchment map scroll, cork & wax seal, optional hemp netting & hanging compass tag

export const meta = {
    id: 'message_in_a_bottle',
    name: 'Message in a Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_clue'],
    sceneTags: ['bottle', 'scroll', 'message', 'pirate', 'nautical', 'quest', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bottleTint: { type: 'select', group: 'style', default: 'sea_green', options: ['sea_green', 'amber_rum', 'cobalt_tide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        hasRopeNetting: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sea Glass Bottle', values: { bottleTint: 'sea_green', accentColor: '', bodyHeight: 0.34, hasRopeNetting: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Castaway Vial', values: { bottleTint: 'amber_rum', accentColor: '', bodyHeight: 0.26, hasRopeNetting: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Captain Treasure Flagon', values: { bottleTint: 'cobalt_tide', accentColor: '', bodyHeight: 0.44, hasRopeNetting: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Sea Message', values: { bottleTint: 'cobalt_tide', accentColor: '#00E5FF', bodyHeight: 0.36, hasRopeNetting: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Amber Drift Bottle', values: { bottleTint: 'amber_rum', accentColor: '#C93B4B', bodyHeight: 0.32, hasRopeNetting: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'pirate_compass_relic', 'weathered_driftwood_dock', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bottleTint = pick(options.bottleTint, ['sea_green', 'amber_rum', 'cobalt_tide'], 'sea_green');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.26, 0.44, 0.34);
    const hasRopeNetting = options.hasRopeNetting !== undefined ? Boolean(options.hasRopeNetting) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ bottleTint, accentColor, bodyHeight, hasRopeNetting, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        sea_green: { glass: '#7FD8C2', wax: '#C93B4B', ribbon: '#B83242', ember: '#00E5FF', brass: '#D4A24C' },
        amber_rum: { glass: '#D99B4E', wax: '#8E2A38', ribbon: '#C93B4B', ember: '#FF9E2C', brass: '#C7923E' },
        cobalt_tide: { glass: '#5FA8E8', wax: '#D4A24C', ribbon: '#2F6FD6', ember: '#00E5FF', brass: '#B8C4D0' }
    };
    const pal = PALETTES[bottleTint] || PALETTES.sea_green;
    const waxHex = resolveHex(accentColor, pal.wax);
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        neckH: 0.115 * S,
        rBase: 0.104 * S,
        rBelly: 0.122 * S,
        rShoulder: 0.108 * S,
        rNeck: 0.044 * S,
        sandH: 0.052 * S,
        rScroll: 0.036 * S,
        scrollH: Math.min(bodyHeight * 0.72, 0.26) * S,
        tagW: 0.064 * S,
        tagH: 0.088 * S,
        tagD: 0.008 * S
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
    });
    const matSand = makeMat('mat_sand_bed', 'stone_mineral', {
        color: '#E2C285', roughness: 0.88, metalness: 0.0, microKind: 'stone'
    });
    const matParchment = makeMat('mat_parchment', 'cloth_accent', {
        color: '#F2E2BE', roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matParchmentEdge = makeMat('mat_parchment_edge', 'cloth_accent', {
        color: '#D5BC8E', roughness: 0.82, metalness: 0.0
    });
    const matCork = makeMat('mat_cork', 'wood_natural', {
        color: '#A06F42', roughness: 0.84, metalness: 0.0, microKind: 'cork'
    });
    const matHemp = makeMat('mat_hemp_rope', 'wood_natural', {
        color: '#B89664', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matWax = makeMat('mat_wax_seal', 'secondary_trim', {
        color: waxHex, roughness: 0.32, metalness: 0.04
    });
    const matRibbon = makeMat('mat_scroll_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.70, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_brass_ring', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBarnacle = makeMat('mat_barnacle', 'stone_mineral', {
        color: '#C7C2B4', roughness: 0.86, metalness: 0.02
    });
    const matPebble = makeMat('mat_sea_pebble', 'primary_surface', {
        color: '#6BB8A8', roughness: 0.28, metalness: 0.06
    });
    const matEmber = makeMat('mat_sea_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.08,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScrollDecal = makeCanvasDecal('mat_scroll_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(242, 226, 190, 0.92)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#7A5430';
        ctx.lineWidth = 6;
        ctx.strokeRect(20, 20, w - 40, h - 40);

        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 5;
        ctx.setLineDash([12, 10]);
        ctx.beginPath();
        ctx.moveTo(64, h * 0.72);
        ctx.quadraticCurveTo(w * 0.42, h * 0.56, w * 0.56, h * 0.36);
        ctx.quadraticCurveTo(w * 0.68, h * 0.24, w * 0.78, h * 0.28);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.72, h * 0.21);
        ctx.lineTo(w * 0.84, h * 0.33);
        ctx.moveTo(w * 0.84, h * 0.21);
        ctx.lineTo(w * 0.72, h * 0.33);
        ctx.stroke();

        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.28, h * 0.30, 34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h * 0.30 - 44);
        ctx.lineTo(w * 0.28, h * 0.30 + 44);
        ctx.moveTo(w * 0.28 - 44, h * 0.30);
        ctx.lineTo(w * 0.28 + 44, h * 0.30);
        ctx.stroke();

        ctx.fillStyle = '#4A2F1B';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.fillText('ISLA ORO', w * 0.5, h * 0.86, w * 0.76);
    }, { width: 256, height: 384, roughness: 0.78 });

    const matWaxEmblem = makeCanvasDecal('mat_wax_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F6D79A';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.moveTo(w * 0.34, h * 0.38);
        ctx.lineTo(w * 0.66, h * 0.38);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.60, w * 0.18, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32 });

    const matTagDecal = makeCanvasDecal('mat_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2E2BE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5430';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.strokeStyle = '#3B5E78';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.5, h * 0.68);
        ctx.moveTo(w * 0.26, h * 0.44);
        ctx.lineTo(w * 0.74, h * 0.44);
        ctx.stroke();

        ctx.fillStyle = '#8E2A38';
        ctx.font = 'bold 42px serif';
        ctx.textAlign = 'center';
        ctx.fillText('S.O.S.', w * 0.5, h * 0.86, w * 0.76);
    }, { width: 256, height: 320, roughness: 0.78 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.bottleTint] || PALETTES.sea_green;
        const wHex = rHex(applied.accentColor, p.wax);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(wHex);
        if (matByName.mat_scroll_ribbon) matByName.mat_scroll_ribbon.color.set(p.ribbon);
        if (matByName.mat_brass_ring) matByName.mat_brass_ring.color.set(p.brass);
        if (matByName.mat_sea_ember) {
            matByName.mat_sea_ember.color.set(eHex);
            setDayEmissive(matByName.mat_sea_ember, eHex, 0.18);
            setNightEmissive(matByName.mat_sea_ember, eHex, 1.45);
        }
    });

    const profilePts = [
        [0, 0],
        [L.rBase * 0.90, 0],
        [L.rBase, 0.016 * S],
        [L.rBelly, L.bodyH * 0.26],
        [L.rBelly * 0.99, L.bodyH * 0.62],
        [L.rShoulder, L.bodyH * 0.82],
        [L.rNeck * 1.45, L.bodyH * 0.94],
        [L.rNeck, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.78],
        [L.rNeck * 1.32, L.bodyH + L.neckH * 0.90],
        [L.rNeck * 1.24, L.bodyH + L.neckH],
        [L.rNeck * 0.80, L.bodyH + L.neckH],
        [L.rNeck * 0.80, L.bodyH + L.neckH * 0.50],
        [0, L.bodyH + L.neckH * 0.50]
    ];

    const evalOuterR = (y) => {
        const cy = clamp(y, 0, L.bodyH + L.neckH, 0);
        for (let i = 1; i < 11; i++) {
            const [r0, y0] = profilePts[i];
            const [r1, y1] = profilePts[i + 1];
            if (cy <= y1) {
                const t = y1 > y0 ? (cy - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rNeck;
    };

    // 1. Outer Glass Bottle
    const glassGeo = makeLatheProfile(profilePts, 20);
    animGroup.add(markNamedPart(makeMesh('bottle_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Inner Sand Bed & Sea-Glass Pebbles
    const sandGeo = makeLatheProfile([
        [0, 0.014 * S],
        [L.rBase * 0.80, 0.014 * S],
        [L.rBelly * 0.84, L.sandH * 0.78],
        [L.rBelly * 0.76, L.sandH],
        [L.rBelly * 0.32, L.sandH + 0.008 * S],
        [0, L.sandH + 0.010 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('bottle_sand_bed', sandGeo, matSand, false)));
    sandGeo.dispose();

    for (const [idx, px, pz, rx, ry, rz] of [
        [1, -0.044, 0.036, 0.018, 0.010, 0.014],
        [2, 0.046, -0.032, 0.015, 0.009, 0.013]
    ]) {
        const pebGeo = makeSmoothBlob(rx * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleY: ry / rx, scaleZ: rz / rx, seed: idx * 17 });
        const peb = makeMesh(`bottle_pebble_${idx}`, pebGeo, matPebble, false);
        peb.position.set(px * S, L.sandH + 0.002 * S, pz * S);
        peb.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
        animGroup.add(peb);
        pebGeo.dispose();
    }

    const emberGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.18, scaleY: 0.85, seed: 91 });
    const emberMesh = markNamedPart(makeMesh('bottle_sea_ember', emberGeo, matEmber, false));
    emberMesh.position.set(0.042 * S, L.sandH + 0.008 * S, 0.038 * S);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    // 3. Tilted Rolled Parchment Scroll Assembly
    const scrollGroup = makeGroup('scroll_assembly');
    const scrollGeo = makeLatheProfile([
        [0, -L.scrollH * 0.5],
        [L.rScroll * 1.08, -L.scrollH * 0.5],
        [L.rScroll * 1.03, -L.scrollH * 0.36],
        [L.rScroll * 0.96, 0],
        [L.rScroll * 1.04, L.scrollH * 0.36],
        [L.rScroll * 1.09, L.scrollH * 0.5],
        [0, L.scrollH * 0.5]
    ], 16);
    const scrollMesh = markNamedPart(makeMesh('scroll_body', scrollGeo, matParchment, false));
    scrollGroup.add(scrollMesh);
    scrollGeo.dispose();

    mountSurfaceDecal('scroll_map_decal', scrollMesh, matScrollDecal, [L.rScroll * 1.55, L.scrollH * 0.68], {
        face: '+z', surfaceOffset: 0.003 * S, conformToSurface: 'auto', parent: scrollGroup
    });

    for (const [tag, sy] of [['top', L.scrollH * 0.5], ['bot', -L.scrollH * 0.5]]) {
        const capGeo = makeLatheProfile([
            [L.rScroll * 0.35, -0.004 * S],
            [L.rScroll * 0.88, -0.004 * S],
            [L.rScroll * 0.88, 0.004 * S],
            [L.rScroll * 0.35, 0.004 * S]
        ], 12);
        const cap = makeMesh(`scroll_end_cap_${tag}`, capGeo, matParchmentEdge, false);
        cap.position.y = sy;
        scrollGroup.add(cap);
        capGeo.dispose();
    }

    const bandGeo = makeLatheProfile([
        [L.rScroll * 0.94, -0.014 * S],
        [L.rScroll * 1.07, -0.012 * S],
        [L.rScroll * 1.07, 0.012 * S],
        [L.rScroll * 0.94, 0.014 * S]
    ], 14);
    scrollGroup.add(makeMesh('scroll_ribbon_band', bandGeo, matRibbon, false));
    bandGeo.dispose();

    for (const [ti, sx, sy, sz] of [[1, -0.016, -0.044, 0.012], [2, 0.018, -0.052, 0.010]]) {
        const tailGeo = makeTaperedTube([
            [0, 0, L.rScroll * 1.04],
            [sx * 0.6 * S, sy * 0.5 * S, L.rScroll * 1.12 + sz * 0.5 * S],
            [sx * S, sy * S, L.rScroll * 1.06 + sz * S]
        ], [0.005 * S, 0.004 * S, 0.002 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
        scrollGroup.add(makeMesh(`scroll_ribbon_tail_${ti}`, tailGeo, matRibbon, false));
        tailGeo.dispose();
    }

    const scrollDotGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.015 * S, 0.005 * S], [0.011 * S, 0.007 * S], [0, 0.007 * S]
    ], 12);
    const scrollDot = makeMesh('scroll_wax_dot', scrollDotGeo, matWax, false);
    scrollDot.rotation.x = Math.PI * 0.5;
    scrollDot.position.set(0, 0, L.rScroll * 1.03);
    scrollGroup.add(scrollDot);
    scrollDotGeo.dispose();

    scrollGroup.position.set(-0.008 * S, L.sandH + L.scrollH * 0.48, 0.004 * S);
    scrollGroup.rotation.set(0.06, -0.22, -0.15);
    animGroup.add(scrollGroup);

    // 4. Cork Stopper, Melted Wax Cap & Dripping Wax Seal
    const corkBaseY = L.bodyH + L.neckH * 0.44;
    const corkTopY = L.bodyH + L.neckH + 0.066 * S;
    const corkGeo = makeLatheProfile([
        [0, corkBaseY],
        [L.rNeck * 0.78, corkBaseY],
        [L.rNeck * 0.94, L.bodyH + L.neckH],
        [L.rNeck * 1.06, corkTopY - 0.006 * S],
        [L.rNeck * 0.96, corkTopY],
        [0, corkTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('bottle_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const waxCapGeo = makeLatheProfile([
        [0, corkTopY - 0.004 * S],
        [L.rNeck * 1.12, corkTopY - 0.008 * S],
        [L.rNeck * 1.14, L.bodyH + L.neckH + 0.018 * S],
        [L.rNeck * 1.38, L.bodyH + L.neckH + 0.002 * S],
        [L.rNeck * 1.36, L.bodyH + L.neckH - 0.018 * S],
        [L.rNeck * 1.06, L.bodyH + L.neckH - 0.022 * S],
        [L.rNeck * 1.06, corkTopY - 0.012 * S],
        [0, corkTopY + 0.010 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('bottle_wax_cap', waxCapGeo, matWax)));
    waxCapGeo.dispose();

    const dripAngles = [0.18, 1.42, 3.05, 4.78];
    const dripLens = [0.056, 0.038, 0.048, 0.034];
    for (let i = 0; i < dripAngles.length; i++) {
        const a = dripAngles[i];
        const c = Math.cos(a), s = Math.sin(a);
        const yTop = L.bodyH + L.neckH - 0.010 * S;
        const yBot = yTop - dripLens[i] * S;
        const pts = [];
        for (let k = 0; k <= 4; k++) {
            const y = yTop + (yBot - yTop) * (k / 4);
            const r = evalOuterR(y) + 0.006 * S;
            pts.push([c * r, y, s * r]);
        }
        const dripGeo = makeTaperedTube(pts, [0.008 * S, 0.006 * S, 0.007 * S, 0.009 * S, 0.004 * S], 10, 6);
        animGroup.add(makeMesh(`bottle_wax_drip_${i + 1}`, dripGeo, matWax));
        dripGeo.dispose();
    }

    // Neck Hemp Twine Collar (Always Present)
    const twineY0 = L.bodyH + 0.012 * S;
    const twineY1 = L.bodyH + L.neckH * 0.56;
    const twineGeo = wrapRibbonOnSurface((y) => evalOuterR(y) + 0.005 * S, twineY0, twineY1, {
        turns: 3.5, samples: 48, thickness: 0.007 * S, width: 0.011 * S, profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh('bottle_neck_twine', twineGeo, matHemp)));
    twineGeo.dispose();

    // Front Wax Stamp Medallion on Twine Collar
    const sealY = (twineY0 + twineY1) * 0.5;
    const sealR = 0.024 * S;
    const neckSealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [sealR, 0], [sealR * 1.04, 0.007 * S], [sealR * 0.88, 0.011 * S], [0, 0.011 * S]
    ], 14));
    const neckSeal = markNamedPart(makeMesh('bottle_neck_wax_seal', neckSealGeo, matWax));
    neckSeal.rotation.x = Math.PI * 0.5;
    neckSeal.position.set(0, sealY, evalOuterR(sealY) + 0.008 * S);
    animGroup.add(neckSeal);
    neckSealGeo.dispose();

    mountSurfaceDecal('bottle_wax_emblem_decal', neckSeal, matWaxEmblem, [sealR * 1.50, sealR * 1.50], {
        face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, conformToSurface: false
    });

    // Lower-Rear & Side Barnacles for 360-Degree & Back-3/4 Detail
    for (const [bi, ang, by, br, bh] of [
        [1, 2.35, 0.048, 0.016, 0.014],
        [2, 2.58, 0.032, 0.012, 0.011],
        [3, -1.85, 0.040, 0.014, 0.012]
    ]) {
        const bGeo = makeLatheProfile([
            [0, 0], [br * S, 0], [br * 0.72 * S, bh * S], [br * 0.38 * S, bh * 0.78 * S], [0, bh * 0.60 * S]
        ], 9);
        const barn = makeMesh(`bottle_barnacle_${bi}`, bGeo, matBarnacle);
        const rSurf = evalOuterR(by * S) - 0.003 * S;
        barn.position.set(Math.sin(ang) * rSurf, by * S, Math.cos(ang) * rSurf);
        barn.rotation.set(Math.cos(ang) * 1.35, 0, -Math.sin(ang) * 1.35);
        animGroup.add(barn);
        bGeo.dispose();
    }

    // 5. Optional Nautical Hemp Netting & Hanging Compass Tag (Structure Knob)
    if (hasRopeNetting) {
        for (const [ringName, ry] of [
            ['bottle_net_ring_base', 0.028 * S],
            ['bottle_net_ring_waist', L.bodyH * 0.48],
            ['bottle_net_ring_shoulder', L.bodyH * 0.80]
        ]) {
            const ringGeo = wrapRibbonOnSurface((y) => evalOuterR(y) + 0.007 * S, ry - 0.004 * S, ry + 0.004 * S, {
                turns: 1.04, samples: 28, thickness: 0.008 * S, width: 0.009 * S, profile: 'round'
            });
            animGroup.add(makeMesh(ringName, ringGeo, matHemp));
            ringGeo.dispose();
        }

        const strandCount = 4;
        for (let i = 0; i < strandCount; i++) {
            const baseAng = (i * Math.PI * 2) / strandCount;
            for (const [dirIdx, dirSign] of [[0, 1], [1, -1]]) {
                const pts = [];
                for (let k = 0; k <= 8; k++) {
                    const u = k / 8;
                    const y = 0.026 * S + u * (L.bodyH * 0.78 - 0.026 * S);
                    const ang = baseAng + dirSign * u * (Math.PI * 0.5);
                    const r = evalOuterR(y) + 0.008 * S;
                    pts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
                }
                const strandGeo = makeTaperedTube(pts, 0.0055 * S, 12, 6);
                animGroup.add(makeMesh(`bottle_net_strand_${i * 2 + dirIdx + 1}`, strandGeo, matHemp));
                strandGeo.dispose();
            }
        }

        const ringAng = 0.62;
        const rNeckRing = evalOuterR(twineY0 + 0.008 * S) + 0.012 * S;
        const brassLoopGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 8, 16);
        const brassLoop = makeMesh('bottle_neck_brass_ring', brassLoopGeo, matBrass);
        brassLoop.position.set(Math.sin(ringAng) * rNeckRing, twineY0 + 0.008 * S, Math.cos(ringAng) * rNeckRing);
        brassLoop.rotation.y = ringAng + Math.PI * 0.5;
        animGroup.add(brassLoop);
        brassLoopGeo.dispose();

        const maxOuterR = Math.max(L.rBelly, L.rBase, L.rShoulder);
        const tagRadial = maxOuterR + 0.022 * S;
        const tagY = L.bodyH * 0.56;
        const tagX = Math.sin(ringAng) * tagRadial;
        const tagZ = Math.cos(ringAng) * tagRadial;

        const cordPts = [
            [Math.sin(ringAng) * rNeckRing, twineY0 + 0.004 * S, Math.cos(ringAng) * rNeckRing],
            [Math.sin(ringAng) * (maxOuterR + 0.018 * S), L.bodyH * 0.86, Math.cos(ringAng) * (maxOuterR + 0.018 * S)],
            [tagX, tagY + L.tagH * 0.46, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 10, 6);
        animGroup.add(makeMesh('bottle_tag_cord', cordGeo, matHemp));
        cordGeo.dispose();

        const tagGroup = makeGroup('hanging_tag_assembly');
        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('bottle_hanging_tag', tagGeo, matParchment));
        tagGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('bottle_tag_decal', tagMesh, matTagDecal, [L.tagW * 0.88, L.tagH * 0.88], {
            face: '+z', surfaceOffset: 0.0025 * S, conformToSurface: false, parent: tagGroup
        });

        const eyeletGeo = new THREE.TorusGeometry(0.006 * S, 0.0022 * S, 6, 12);
        const eyelet = makeMesh('bottle_tag_rivet', eyeletGeo, matBrass);
        eyelet.position.set(0, L.tagH * 0.36, L.tagD * 0.5 + 0.001 * S);
        tagGroup.add(eyelet);
        eyeletGeo.dispose();

        tagGroup.position.set(tagX, tagY, tagZ);
        tagGroup.rotation.set(-0.06, ringAng, 0.08);
        animGroup.add(tagGroup);
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}