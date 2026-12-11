// Asset: wooden_support_beam | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Modular 2.000m mine-shaft timber support beam with stone footings, iron straps, selectable bracing & hanging lantern.
// Strict 2m X-grid lock (flatAxes: ['x'] on lintel), walkable 3-collider arch, 4-view detail & night emissive lantern.

export const meta = {
    id: 'wooden_support_beam',
    name: 'Wooden Support Beam',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_arch', 'tiling_beam', 'hanging_lantern'],
    sceneTags: ['mine', 'cave', 'timber', 'wooden', 'support', 'beam', 'modular', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mine_oak', options: ['mine_oak', 'charred_pine', 'mossy_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beamHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.2, step: 0.2 },
        braceStyle: { type: 'select', group: 'structure', default: 'diagonal_knees', options: ['diagonal_knees', 'arched_corbels', 'double_truss'] },
        hasMinerLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Mine Oak Support', values: { colorway: 'mine_oak', accentColor: '', beamHeight: 2.8, braceStyle: 'diagonal_knees', hasMinerLantern: true, nightMode: false } },
        compact_min: { label: 'Low Bare Timber', values: { colorway: 'mine_oak', accentColor: '', beamHeight: 2.4, braceStyle: 'diagonal_knees', hasMinerLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Double Truss', values: { colorway: 'charred_pine', accentColor: '', beamHeight: 3.2, braceStyle: 'double_truss', hasMinerLantern: true, nightMode: false } },
        night_or_state: { label: 'Lit Shaft Night', values: { colorway: 'mine_oak', accentColor: '#FF9E2C', beamHeight: 2.8, braceStyle: 'arched_corbels', hasMinerLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Arched Corbel', values: { colorway: 'mossy_cedar', accentColor: '#3FB950', beamHeight: 3.0, braceStyle: 'arched_corbels', hasMinerLantern: false, nightMode: false } }
    },
    relatedAssets: ['mine_cart_track_straight', 'wooden_ore_crate', 'hanging_mine_lantern', 'cave_rock_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mine_oak', 'charred_pine', 'mossy_cedar'], 'mine_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beamHeight = clamp(options.beamHeight, 2.4, 3.2, 2.8);
    const braceStyle = pick(options.braceStyle, ['diagonal_knees', 'arched_corbels', 'double_truss'], 'diagonal_knees');
    const hasMinerLantern = options.hasMinerLantern !== undefined ? Boolean(options.hasMinerLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, beamHeight, braceStyle, hasMinerLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mine_oak: { wood: '#9C6B3F', woodDark: '#6E4726', stone: '#767E8A', iron: '#383F48', brass: '#D4A24C', flame: '#FF9E2C', stencil: '#E6B84C' },
        charred_pine: { wood: '#5C4332', woodDark: '#3E2C20', stone: '#585F6B', iron: '#2C3138', brass: '#C49240', flame: '#FF8A2B', stencil: '#D9A74A' },
        mossy_cedar: { wood: '#7D6846', woodDark: '#524933', stone: '#617066', iron: '#343B40', brass: '#BFA054', flame: '#3FB950', stencil: '#A5C882' }
    };
    const pal = PALETTES[colorway] || PALETTES.mine_oak;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        spanW: 2.0,
        beamH: beamHeight,
        lintelH: 0.28,
        lintelD: 0.34,
        laggingH: 0.06,
        footingH: 0.24,
        footingW: 0.36,
        footingD: 0.44,
        postW: 0.26,
        postD: 0.28,
        postX: 0.78,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.4)
    });

    const lintelTopY = L.beamH - L.laggingH;
    const lintelCenterY = lintelTopY - L.lintelH * 0.5;
    const lintelBotY = lintelTopY - L.lintelH;
    const postH = lintelBotY - L.footingH + 0.04;
    const postCenterY = L.footingH + (lintelBotY - L.footingH) * 0.5;

    const matWood = makeMat('mat_beam_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.beamH], weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_beam_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.beamH], weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_beam_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.beamH]
    });
    const matIron = makeMat('mat_beam_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_beam_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D8EEFA', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.04,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matSectorDecal = makeCanvasDecal('mat_sector_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2A2F36';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = pal.stencil;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.42, w - 44);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillStyle = '#D7DCE2';
        ctx.fillText('LOAD 12T', w * 0.5, h * 0.74, w - 48);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.18, transparent: true, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mine_oak;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_beam_wood) matByName.mat_beam_wood.color.set(p.wood);
        if (matByName.mat_beam_wood_dark) matByName.mat_beam_wood_dark.color.set(p.woodDark);
        if (matByName.mat_beam_stone) matByName.mat_beam_stone.color.set(p.stone);
        if (matByName.mat_beam_iron) matByName.mat_beam_iron.color.set(p.iron);
        if (matByName.mat_beam_brass) matByName.mat_beam_brass.color.set(p.brass);
        if (matByName.mat_lantern_flame) {
            matByName.mat_lantern_flame.color.set(f);
            setDayEmissive(matByName.mat_lantern_flame, f, 0.35);
            setNightEmissive(matByName.mat_lantern_flame, f, 1.85);
        }
    });

    const leftPostGroup = [];
    const rightPostGroup = [];
    const topBeamGroup = [];

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footingW, L.footingH, L.footingD, 0.022, { segments: 2, smoothness: L.smooth, taper: 0.88 }));
    const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.056, 0.036, L.postD + 0.056, 0.008, 1, 2.5));
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.018, 2, L.smooth));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032, 0.088, L.postD + 0.032, 0.010, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.026, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const bucket = sgn > 0 ? leftPostGroup : rightPostGroup;

        const footing = markNamedPart(makeMesh(`footing_stone_${tag}`, footingGeo, matStone));
        footing.position.set(px, L.footingH * 0.5, 0);
        animGroup.add(footing);
        bucket.push(footing);

        const anchor = markNamedPart(makeMesh(`anchor_plate_${tag}`, anchorGeo, matIron));
        anchor.position.set(px, L.footingH + 0.012, 0);
        animGroup.add(anchor);
        bucket.push(anchor);

        const post = markNamedPart(makeMesh(`post_timber_${tag}`, postGeo, matWood));
        post.position.set(px, postCenterY, 0);
        animGroup.add(post);
        bucket.push(post);

        const midCollarY = L.footingH + (lintelBotY - L.footingH) * 0.46;
        const topCollarY = lintelBotY - 0.07;

        const midCollar = markNamedPart(makeMesh(`iron_collar_mid_${tag}`, collarGeo, matIron));
        midCollar.position.set(px, midCollarY, 0);
        animGroup.add(midCollar);

        const topCollar = markNamedPart(makeMesh(`iron_collar_top_${tag}`, collarGeo, matIron));
        topCollar.position.set(px, topCollarY, 0);
        animGroup.add(topCollar);

        for (const zSide of [-1, 1]) {
            const zTag = zSide > 0 ? 'f' : 'b';
            const boltZ = zSide * (L.postD * 0.5 + 0.018);
            for (const bxOff of [-0.075, 0.075]) {
                const bMid = makeMesh(`bolt_mid_${tag}_${zTag}_${bxOff > 0 ? 'a' : 'b'}`, boltGeo, matIron);
                bMid.position.set(px + bxOff, midCollarY, boltZ);
                animGroup.add(bMid);

                const bTop = makeMesh(`bolt_top_${tag}_${zTag}_${bxOff > 0 ? 'a' : 'b'}`, boltGeo, matIron);
                bTop.position.set(px + bxOff, topCollarY, boltZ);
                animGroup.add(bTop);
            }
        }
    }
    footingGeo.dispose();
    anchorGeo.dispose();
    postGeo.dispose();
    collarGeo.dispose();

    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, L.lintelH, L.lintelD, 0.018, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }));
    const lintelMain = markNamedPart(makeMesh('beam_lintel_main', lintelGeo, matWood));
    lintelMain.position.set(0, lintelCenterY, 0);
    animGroup.add(lintelMain);
    topBeamGroup.push(lintelMain);
    lintelGeo.dispose();

    const laggingCount = 5;
    const laggingSpan = 1.92;
    const laggingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.laggingH + 0.01, 0.56, 0.012, 1, L.smooth));
    for (let i = 0; i < laggingCount; i++) {
        const u = laggingCount > 1 ? i / (laggingCount - 1) : 0.5;
        const lx = -laggingSpan * 0.5 + 0.16 + u * (laggingSpan - 0.32);
        const plank = markNamedPart(makeMesh(`lagging_plank_${i + 1}`, laggingGeo, i % 2 === 0 ? matWoodDark : matWood));
        plank.position.set(lx, lintelTopY + L.laggingH * 0.5 - 0.006, (rand() - 0.5) * 0.025);
        plank.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.02);
        animGroup.add(plank);
        topBeamGroup.push(plank);
    }
    laggingGeo.dispose();

    const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.10, -0.02], [0.10, -0.02], [0.06, 0.032], [-0.08, 0.018]], 0.20, 0.006, { axis: 'z', cornerRadius: 0.005 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wedge = makeMesh(`shim_wedge_${tag}`, wedgeGeo, matWoodDark);
        wedge.position.set(sgn * (L.postX - 0.04), lintelTopY + 0.01, 0);
        wedge.rotation.y = sgn > 0 ? 0 : Math.PI;
        animGroup.add(wedge);
    }
    wedgeGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.18, 0.14], [0.18, 0.14], [0.18, -0.04], [-0.04, -0.18], [-0.18, -0.18]], 0.024, 0.005, { axis: 'z', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (const zSide of [-1, 1]) {
            const zTag = zSide > 0 ? 'f' : 'b';
            const gusset = markNamedPart(makeMesh(`gusset_plate_${tag}_${zTag}`, gussetGeo, matIron));
            gusset.position.set(sgn * (L.postX - 0.04), lintelBotY + 0.02, zSide * (L.lintelD * 0.5 + 0.012));
            if (sgn < 0) gusset.rotation.y = Math.PI;
            animGroup.add(gusset);
        }
    }
    gussetGeo.dispose();

    if (braceStyle === 'diagonal_knees' || braceStyle === 'double_truss') {
        const braceDropY = Math.min(0.66, (lintelBotY - L.footingH) * 0.34);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pA = [sgn * (L.postX - L.postW * 0.35), lintelBotY - braceDropY, 0];
            const pB = [sgn * 0.22, lintelBotY + 0.02, 0];
            const brace = markNamedPart(makeStrutBetween(`knee_brace_${tag}`, pA, pB, [0.088, 0.088], matWoodDark, {
                embed: 0.025, radialSeg: 4, parent: animGroup
            }));
            brace.rotation.y += Math.PI * 0.25;
        }
    }

    if (braceStyle === 'arched_corbels') {
        const corbelPts = [
            [0.0, 0.0],
            [0.54, 0.0],
            [0.54, -0.08],
            [0.36, -0.16],
            [0.20, -0.32],
            [0.10, -0.54],
            [0.0, -0.58]
        ];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.20, 0.014, { axis: 'z', cornerRadius: 0.012 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const corbel = markNamedPart(makeMesh(`corbel_arch_${tag}`, corbelGeo, matWoodDark));
            corbel.position.set(sgn * (L.postX - L.postW * 0.5 + 0.015), lintelBotY + 0.015, 0);
            if (sgn > 0) corbel.rotation.y = Math.PI;
            animGroup.add(corbel);
        }
        corbelGeo.dispose();

        const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.11, 0.08], [0.11, 0.08], [0.075, -0.12], [-0.075, -0.12]], L.lintelD + 0.036, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const keystone = markNamedPart(makeMesh('corbel_keystone', keyGeo, matWoodDark));
        keystone.position.set(0, lintelBotY - 0.02, 0);
        animGroup.add(keystone);
        keyGeo.dispose();
    }

    if (braceStyle === 'double_truss') {
        const collarY = lintelBotY - 0.56;
        const collarBeam = markNamedPart(makeMesh('truss_collar_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.postW * 0.6, 0.14, 0.22, 0.014, 1, L.smooth)), matWoodDark));
        collarBeam.position.set(0, collarY, 0);
        animGroup.add(collarBeam);

        const kingPost = markNamedPart(makeMesh('truss_king_post', bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.56, 0.20, 0.012, 1, L.smooth)), matWood));
        kingPost.position.set(0, collarY + 0.28, 0);
        animGroup.add(kingPost);

        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.18, 0.024, 0.006, 1, 2.5));
        for (const zSide of [-1, 1]) {
            const strap = makeMesh(`truss_center_strap_${zSide > 0 ? 'f' : 'b'}`, strapGeo, matIron);
            strap.position.set(0, collarY, zSide * (0.11 + 0.012));
            animGroup.add(strap);
        }
        strapGeo.dispose();
    }

    const plaquePlate = markNamedPart(makeMesh('sector_plaque_plate', makeRoundedBox(0.38, 0.19, 0.018, 0.005, 1, 2.5), matIron));
    plaquePlate.position.set(0, lintelCenterY, L.lintelD * 0.5 + 0.010);
    animGroup.add(plaquePlate);
    mountSurfaceDecal('sector_plaque_decal', plaquePlate, matSectorDecal, [0.35, 0.17], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    if (hasMinerLantern) {
        const lx = -L.postX + L.postW * 0.5 + 0.14;
        const hookY = lintelBotY - 0.42;

        const hookArm = markNamedPart(makeMesh('lantern_hook_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.036, 0.036, 0.006, 1, 2.5)), matIron));
        hookArm.position.set(-L.postX + L.postW * 0.5 + 0.08, hookY, 0);
        animGroup.add(hookArm);

        const hookPlate = makeMesh('lantern_hook_plate', makeRoundedBox(0.024, 0.14, 0.085, 0.005, 1, 2.5), matIron);
        hookPlate.position.set(-L.postX + L.postW * 0.5 + 0.008, hookY - 0.02, 0);
        animGroup.add(hookPlate);

        const bailGeo = new THREE.TorusGeometry(0.028, 0.007, 6, 12);
        const bail = makeMesh('lantern_bail', bailGeo, matIron);
        bail.position.set(lx, hookY - 0.035, 0);
        animGroup.add(bail);
        bailGeo.dispose();

        const lanternTopY = hookY - 0.06;
        const capGeo = makeLatheProfile([[0, 0.06], [0.028, 0.055], [0.068, 0.015], [0.078, 0.0], [0, 0.0]], 12);
        const lanternCap = markNamedPart(makeMesh('lantern_cap', capGeo, matBrass));
        lanternCap.position.set(lx, lanternTopY - 0.06, 0);
        animGroup.add(lanternCap);
        capGeo.dispose();

        const baseGeo = makeLatheProfile([[0, 0.0], [0.072, 0.0], [0.082, 0.025], [0.065, 0.055], [0, 0.055]], 12);
        const lanternBase = markNamedPart(makeMesh('lantern_base', baseGeo, matBrass));
        lanternBase.position.set(lx, lanternTopY - 0.25, 0);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const glassGeo = makeLatheProfile([[0, 0.0], [0.052, 0.0], [0.060, 0.07], [0.052, 0.14], [0, 0.14]], 12);
        const lanternGlass = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
        lanternGlass.position.set(lx, lanternTopY - 0.198, 0);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const flameMesh = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.028, 0)), matFlame, false));
        flameMesh.scale.set(0.85, 1.45, 0.85);
        flameMesh.position.set(lx, lanternTopY - 0.135, 0);
        animGroup.add(flameMesh);

        for (let g = 0; g < 3; g++) {
            const ang = (g / 3) * Math.PI * 2 + 0.35;
            const gx = lx + Math.cos(ang) * 0.066;
            const gz = Math.sin(ang) * 0.066;
            makeStrutBetween(`lantern_guard_${g + 1}`, [gx, lanternTopY - 0.20, gz], [gx, lanternTopY - 0.055, gz], [0.006, 0.006], matIron, {
                embed: 0.008, radialSeg: 6, parent: animGroup
            });
        }
    }

    boltGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [L.postX, L.beamH * 0.60, L.postD * 0.5 + 0.005], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(leftPostGroup, { name: 'col_post_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(rightPostGroup, { name: 'col_post_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(topBeamGroup, { name: 'col_lintel_top', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}