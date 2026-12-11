// Asset: arena_stone_steps | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m grid-locked modular colosseum/arena stone steps with bullnose treads, rear blind arcade, optional sloped side cheeks & corner bronze braziers.

export const meta = {
    id: 'arena_stone_steps',
    name: 'Arena Stone Steps',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'arena_seating', 'tiling_steps'],
    sceneTags: ['arena', 'colosseum', 'steps', 'stairs', 'stone', 'modular', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_sand', options: ['travertine_sand', 'obsidian_gladiator', 'imperial_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stepCount: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        totalRise: { type: 'number', group: 'proportion', default: 1.5, min: 1.0, max: 2.0, step: 0.25 },
        hasSideCheeks: { type: 'boolean', group: 'structure', default: true },
        hasBrazierPosts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Colosseum Steps', values: { colorway: 'travertine_sand', accentColor: '', stepCount: 5, totalRise: 1.5, hasSideCheeks: true, hasBrazierPosts: true, nightMode: false } },
        compact_min: { label: 'Low Open Run', values: { colorway: 'travertine_sand', accentColor: '', stepCount: 3, totalRise: 1.0, hasSideCheeks: false, hasBrazierPosts: false, nightMode: false } },
        grand_max: { label: 'Grand Imperial Tier', values: { colorway: 'imperial_marble', accentColor: '', stepCount: 7, totalRise: 2.0, hasSideCheeks: true, hasBrazierPosts: true, nightMode: false } },
        night_or_state: { label: 'Torchlit Gladiator Night', values: { colorway: 'obsidian_gladiator', accentColor: '#FF7A1A', stepCount: 6, totalRise: 1.75, hasSideCheeks: true, hasBrazierPosts: true, nightMode: true } },
        alt_silhouette: { label: 'Broad Parapet Steps', values: { colorway: 'imperial_marble', accentColor: '#D4A24C', stepCount: 4, totalRise: 1.25, hasSideCheeks: true, hasBrazierPosts: false, nightMode: false } }
    },
    relatedAssets: ['arena_arch_balustrade', 'arena_torch_brazier_pillar', 'arena_victory_gate', 'arena_sand_floor_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_sand', 'obsidian_gladiator', 'imperial_marble'], 'travertine_sand');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stepCount = clampInt(options.stepCount, 3, 7, 5);
    const totalRise = clamp(options.totalRise, 1.0, 2.0, 1.5);
    const hasSideCheeks = options.hasSideCheeks !== undefined ? Boolean(options.hasSideCheeks) : true;
    const hasBrazierPosts = options.hasBrazierPosts !== undefined ? Boolean(options.hasBrazierPosts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, stepCount, totalRise, hasSideCheeks, hasBrazierPosts, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_sand: { stone: '#C9B38C', trim: '#9C8460', darkStone: '#6E5D46', bronze: '#C89643', ember: '#FF9E2C' },
        obsidian_gladiator: { stone: '#5A616C', trim: '#3F454F', darkStone: '#2D323A', bronze: '#B57F3A', ember: '#FF6A1A' },
        imperial_marble: { stone: '#DDD7CC', trim: '#B3AA9A', darkStone: '#7C756A', bronze: '#D4A24C', ember: '#FFB340' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_sand;
    const emberHex = resolveHex(accentColor, pal.ember);

    const stepRise = totalRise / stepCount;
    const stepRun = 2.0 / stepCount;
    const L = strictLayout({
        width: 2.0,
        halfW: 1.0,
        depth: 2.0,
        halfD: 1.0,
        totalH: totalRise,
        stepCount,
        stepRise,
        stepRun,
        treadH: Math.min(0.068, stepRise * 0.24),
        nosingOverhang: 0.024,
        insetW: 1.988,
        cheekW: 0.16,
        cheekX: 0.892,
        cheekExtraH: 0.16,
        postH: 0.52,
        postW: 0.20,
        postX: 0.84,
        postZ: -1.0 + Math.min(0.22, stepRun * 0.48),
        aoTopY: totalRise + 0.75,
        smooth: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.aoTopY], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_arena_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04, aoYRange: [0, L.aoTopY], weathering: roleProfile.weatheringPreset
    });
    const matDarkStone = makeMat('mat_arena_dark', 'stone_mineral', {
        color: pal.darkStone, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.aoTopY]
    });
    const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmber = makeMat('mat_arena_ember', 'emissive_core', {
        color: emberHex, roughness: 0.14, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_arena_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.46;
        ctx.fillStyle = '#6E5D46';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.022;
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rOut * 0.25, cy + Math.sin(ang) * rOut * 0.25);
            ctx.lineTo(cx + Math.cos(ang) * rOut * 0.72, cy + Math.sin(ang) * rOut * 0.72);
            ctx.stroke();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.68, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_sand;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_trim) matByName.mat_arena_trim.color.set(p.trim);
        if (matByName.mat_arena_dark) matByName.mat_arena_dark.color.set(p.darkStone);
        if (matByName.mat_arena_bronze) matByName.mat_arena_bronze.color.set(p.bronze);
        if (matByName.mat_arena_ember) {
            matByName.mat_arena_ember.color.set(eHex);
            setDayEmissive(matByName.mat_arena_ember, eHex, 0.25);
            setNightEmissive(matByName.mat_arena_ember, eHex, 1.65);
        }
    });

    // 1. Primary Stepped Masonry Tiers (flush 2.000m flatAxes: ['x'], zero coplanar overlap)
    let topTreadMesh = null;
    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.036, 0.032, 0.008, 1, 2.4));
    const reliefGeo = makeRoundedBox(0.46, Math.max(0.06, L.stepRise - L.treadH - 0.045), 0.022, 0.008, 1, 2.5);

    for (let i = 0; i < L.stepCount; i++) {
        const idx = i + 1;
        const yTop = idx * L.stepRise;
        const riserH = yTop - L.treadH;
        const zFront = L.halfD - i * L.stepRun;
        const zCenter = zFront - L.stepRun * 0.5;

        const riserGeo = makeRoundedBox(L.width, riserH, L.stepRun, 0.010, {
            segments: 1, smoothness: L.smooth, flatAxes: ['x']
        });
        const riser = markNamedPart(makeMesh(`step_riser_${idx}`, riserGeo, matStone));
        riser.position.set(0, riserH * 0.5, zCenter);
        animGroup.add(riser);
        riserGeo.dispose();

        const treadD = L.stepRun + L.nosingOverhang;
        const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.insetW, L.treadH, treadD, 0.014, 1, L.smooth));
        const tread = markNamedPart(makeMesh(`step_tread_${idx}`, treadGeo, matTrim));
        tread.position.set(0, yTop - L.treadH * 0.5, zCenter + L.nosingOverhang * 0.5);
        animGroup.add(tread);
        treadGeo.dispose();
        if (i === L.stepCount - 1) topTreadMesh = tread;

        // Carved ashlar relief panels on each front riser face
        const riserFaceY = (yTop - L.stepRise) + (L.stepRise - L.treadH) * 0.5;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const jitterX = (rand() - 0.5) * 0.03;
            const relief = makeMesh(`step_relief_${tag}_${idx}`, reliefGeo, matDarkStone);
            relief.position.set(sgn * 0.40 + jitterX, riserFaceY, zFront + 0.006);
            animGroup.add(relief);

            const stud = makeMesh(`step_nosing_stud_${tag}_${idx}`, studGeo, nightMode ? matEmber : matBronze);
            stud.position.set(sgn * 0.72, yTop - L.treadH - 0.022, zFront + 0.010);
            animGroup.add(stud);
        }
    }
    studGeo.dispose();
    reliefGeo.dispose();

    // 2. Front Apron Curb & Bronze Drainage Grates
    const apronMesh = markNamedPart(makeMesh(
        'front_apron_curb',
        bakeConvexEdgeHighlight(makeRoundedBox(L.insetW, 0.055, 0.09, 0.012, 1, 2.4)),
        matDarkStone
    ));
    apronMesh.position.set(0, 0.0275, L.halfD + 0.032);
    animGroup.add(apronMesh);

    const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.024, 0.075, 0.006, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const grate = makeMesh(`drain_grate_${tag}`, grateGeo, matBronze);
        grate.position.set(sgn * 0.52, 0.052, L.halfD + 0.030);
        animGroup.add(grate);
    }
    grateGeo.dispose();

    // 3. Rear Colosseum Blind Arcade Wall (Back-3/4 Polish)
    const rearArcadeH = Math.max(0.58, L.totalH - 0.24);
    const rearPanelD = 0.14;
    const rearArcade = markNamedPart(makeMesh(
        'rear_arcade_panel',
        makeRecessedPanel(1.18, rearArcadeH, rearPanelD, 0.08, 0.075, 0.012, { face: '-z' }),
        matTrim
    ));
    rearArcade.position.set(0, rearArcadeH * 0.5 + 0.04, -L.halfD - rearPanelD * 0.5 + 0.02);
    animGroup.add(rearArcade);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.11], [0.11, 0.11], [0.075, -0.11], [-0.075, -0.11]],
        0.10, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const rearKeystone = markNamedPart(makeMesh('rear_keystone', keystoneGeo, matDarkStone));
    rearKeystone.position.set(0, rearArcadeH + 0.01, -L.halfD - 0.08);
    animGroup.add(rearKeystone);
    keystoneGeo.dispose();

    const rearPilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, L.totalH - 0.10, 0.12, 0.012, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`rear_pilaster_${tag}`, rearPilasterGeo, matTrim));
        pil.position.set(sgn * 0.74, (L.totalH - 0.10) * 0.5, -L.halfD - 0.04);
        animGroup.add(pil);
    }
    rearPilasterGeo.dispose();

    const rearCornice = markNamedPart(makeMesh(
        'rear_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.insetW, 0.12, 0.16, 0.014, 1, 2.4)),
        matDarkStone
    ));
    rearCornice.position.set(0, L.totalH - 0.06, -L.halfD - 0.055);
    animGroup.add(rearCornice);

    // 4. Top Landing Arena Medallion Decal (Top-Down Polish)
    if (topTreadMesh) {
        const decalDiam = Math.min(0.42, L.stepRun * 0.76);
        mountSurfaceDecal('landing_crest_decal', topTreadMesh, matCrest, [decalDiam, decalDiam], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 5. Structure Knob 1: Sloped Stone Side Cheek Parapets (strictly inside |x| <= 0.996m)
    if (hasSideCheeks) {
        const cheekPts = [
            [-L.halfD + 0.02, 0.0],
            [L.halfD - 0.02, 0.0],
            [L.halfD - 0.02, L.stepRise + L.cheekExtraH],
            [-L.halfD + L.stepRun, L.totalH + L.cheekExtraH],
            [-L.halfD + 0.02, L.totalH + L.cheekExtraH]
        ];
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.012, {
            axis: 'x', cornerRadius: 0.012
        }));
        const ringGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.10, 0.10, 0.008, 1, 2.4));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cheek = markNamedPart(makeMesh(`side_cheek_${tag}`, cheekGeo, matTrim));
            cheek.position.set(sgn * L.cheekX, 0, 0);
            animGroup.add(cheek);

            const plate = makeMesh(`cheek_mount_${tag}`, plateGeo, matBronze);
            plate.position.set(sgn * (L.cheekX - L.cheekW * 0.5 - 0.012), L.totalH * 0.52, 0.12);
            animGroup.add(plate);

            const ring = makeMesh(`cheek_ring_${tag}`, ringGeo, matBronze);
            ring.rotation.y = Math.PI * 0.5;
            ring.position.set(sgn * (L.cheekX - L.cheekW * 0.5 - 0.028), L.totalH * 0.52 - 0.035, 0.12);
            animGroup.add(ring);
        }
        cheekGeo.dispose();
        ringGeo.dispose();
        plateGeo.dispose();
    }

    // 6. Structure Knob 2: Upper Corner Pedestals & Bronze Fire Braziers (strictly inside |x| <= 0.996m)
    if (hasBrazierPosts) {
        const postBaseY = L.totalH - 0.02;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.014, 1, 2.4));
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.05, 0.055, L.postW + 0.05, 0.010, 1, 2.4));
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0, 0.0],
            [0.055, 0.0],
            [0.068, 0.04],
            [0.118, 0.10],
            [0.128, 0.14],
            [0.105, 0.14],
            [0.082, 0.08],
            [0.0, 0.06]
        ], 12));
        const emberGeo = makeFaceted(new THREE.DodecahedronGeometry(0.068, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const px = sgn * L.postX;
            const post = markNamedPart(makeMesh(`brazier_post_${tag}`, postGeo, matTrim));
            post.position.set(px, postBaseY + L.postH * 0.5, L.postZ);
            animGroup.add(post);

            const cap = makeMesh(`brazier_cap_${tag}`, capGeo, matDarkStone);
            cap.position.set(px, postBaseY + L.postH + 0.018, L.postZ);
            animGroup.add(cap);

            const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze));
            bowl.position.set(px, postBaseY + L.postH + 0.036, L.postZ);
            animGroup.add(bowl);

            const ember = markNamedPart(makeMesh(`brazier_ember_${tag}`, emberGeo, matEmber, false));
            ember.scale.set(1.0, 0.72, 1.0);
            ember.position.set(px, postBaseY + L.postH + 0.148, L.postZ);
            animGroup.add(ember);
        }
        postGeo.dispose();
        capGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // 7. Standard Modular Sockets & Analytical Colliders (OBB sloped ramp + rear core)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.halfD], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [0, L.totalH, -L.halfD + L.stepRun * 0.5], [0, 0, 0], { accepts: ['prop_small'] });

    const slopeAngle = Math.atan2(L.totalH, L.depth);
    const slopeLen = Math.hypot(L.totalH, L.depth);
    addCollider({
        name: 'col_steps_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.totalH * 0.5 - 0.08, 0],
        rot: [slopeAngle, 0, 0],
        halfExtents: [1.0, 0.14, slopeLen * 0.5],
        layer: 'architecture'
    });
    addAutoCollider(animGroup, { name: 'col_steps_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}