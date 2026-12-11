// Asset: arena_stone_steps | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2.0m gladiator arena stone staircase with vaulted rear arcade, cheek walls, braziers & optional runner.

export const meta = {
    id: 'arena_stone_steps',
    name: 'Arena Stone Steps',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_stairs', 'tiling_stairs'],
    sceneTags: ['arena', 'colosseum', 'steps', 'stairs', 'stone', 'modular', 'dungeon'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'colosseum_travertine', options: ['colosseum_travertine', 'obsidian_arena', 'sunbaked_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        totalHeight: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        stepCount: { type: 'number', group: 'proportion', default: 5, min: 4, max: 7, step: 1 },
        sideStyle: { type: 'select', group: 'structure', default: 'brazier_newels', options: ['none', 'cheek_walls', 'brazier_newels'] },
        hasRunner: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arena Brazier Steps', values: { colorway: 'colosseum_travertine', accentColor: '', totalHeight: 1.6, stepCount: 5, sideStyle: 'brazier_newels', hasRunner: false, nightMode: false } },
        compact_min: { label: 'Seamless Mid-Span Steps', values: { colorway: 'colosseum_travertine', accentColor: '', totalHeight: 1.2, stepCount: 4, sideStyle: 'none', hasRunner: false, nightMode: false } },
        grand_max: { label: 'Imperial Grand Steps', values: { colorway: 'sunbaked_sandstone', accentColor: '', totalHeight: 2.0, stepCount: 7, sideStyle: 'brazier_newels', hasRunner: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Night Arena', values: { colorway: 'obsidian_arena', accentColor: '#FF9E2C', totalHeight: 1.6, stepCount: 6, sideStyle: 'brazier_newels', hasRunner: false, nightMode: true } },
        alt_silhouette: { label: 'Parapet Runner Steps', values: { colorway: 'sunbaked_sandstone', accentColor: '#C93B4B', totalHeight: 1.8, stepCount: 5, sideStyle: 'cheek_walls', hasRunner: true, nightMode: false } }
    },
    relatedAssets: ['arena_stone_pillar', 'arena_iron_portcullis', 'arena_standing_brazier', 'arena_spectator_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['colosseum_travertine', 'obsidian_arena', 'sunbaked_sandstone'], 'colosseum_travertine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const totalHeight = clamp(options.totalHeight, 1.2, 2.0, 1.6);
    const stepCount = clampInt(options.stepCount, 4, 7, 5);
    const sideStyle = pick(options.sideStyle, ['none', 'cheek_walls', 'brazier_newels'], 'brazier_newels');
    const hasRunner = Boolean(options.hasRunner);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, totalHeight, stepCount, sideStyle, hasRunner, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        colosseum_travertine: { stone: '#B9AE9A', trim: '#8B806E', bronze: '#C89B4F', iron: '#383E46', cloth: '#B8333E', flame: '#FF9E2C' },
        obsidian_arena: { stone: '#575E69', trim: '#3D434D', bronze: '#B88940', iron: '#2A2F36', cloth: '#8E283A', flame: '#FF7B24' },
        sunbaked_sandstone: { stone: '#CCA97A', trim: '#9B7A50', bronze: '#D4A24C', iron: '#433A32', cloth: '#C93B4B', flame: '#FFAE33' }
    };
    const pal = PALETTES[colorway] || PALETTES.colosseum_travertine;
    const flameHex = resolveHex(accentColor, pal.flame);
    const clothHex = resolveHex(accentColor, pal.cloth);

    const L = strictLayout({
        width: 2.0,
        depth: 2.0,
        totalH: totalHeight,
        stepCount,
        stepH: totalHeight / stepCount,
        stepD: 2.0 / stepCount,
        treadH: 0.068,
        nosing: 0.024,
        rearWallD: 0.22,
        cheekW: 0.18,
        cheekH: 0.34,
        cheekCenterX: 0.906,
        newelW: 0.20,
        newelCenterX: 0.896,
        runnerW: 0.74
    });

    const aoMaxY = L.totalH + (sideStyle === 'none' ? 0.05 : 0.45);
    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, aoMaxY]
    });
    const matTrim = makeMat('mat_arena_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, aoMaxY]
    });
    const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
        color: clothHex, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_arena_ember', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matArenaCrest = makeCanvasDecal('mat_arena_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#756A59';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E8D5B0';
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.33, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2E5CA';
        ctx.font = `bold ${Math.round(w * 0.28)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XIV', cx, cy + w * 0.02, w * 0.54);
    }, { size: 256, clipCircle: true, roughness: 0.68, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.colosseum_travertine;
        const f = rHex(applied.accentColor, p.flame);
        const c = rHex(applied.accentColor, p.cloth);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_trim) matByName.mat_arena_trim.color.set(p.trim);
        if (matByName.mat_arena_bronze) matByName.mat_arena_bronze.color.set(p.bronze);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(c);
        if (matByName.mat_arena_ember) {
            matByName.mat_arena_ember.color.set(f);
            setDayEmissive(matByName.mat_arena_ember, f, 0.32);
            setNightEmissive(matByName.mat_arena_ember, f, 1.6);
        }
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.5);

    // 1. Primary stepped masonry flights (strictly flush x = ±1.000, zero overlap between tiers)
    let topLandingCap = null;
    for (let i = 0; i < L.stepCount; i++) {
        const isFirst = i === 0;
        const isLast = i === L.stepCount - 1;
        const stepTopY = (i + 1) * L.stepH;
        const riserH = stepTopY - L.treadH;
        const zFrontEdge = L.depth * 0.5 - i * L.stepD;
        const zRearEdge = isLast ? (-L.depth * 0.5 + L.rearWallD) : (zFrontEdge - L.stepD);
        const riserFrontZ = isFirst ? (zFrontEdge - L.nosing) : zFrontEdge;
        const riserD = Math.max(0.05, riserFrontZ - zRearEdge);

        const riserGeo = makeRoundedBox(L.width, riserH, riserD, 0.008, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
        const riser = markNamedPart(makeMesh(`step_riser_${i + 1}`, riserGeo, matStone));
        riser.position.set(0, riserH * 0.5, (riserFrontZ + zRearEdge) * 0.5);
        animGroup.add(riser);
        riserGeo.dispose();

        const treadFrontZ = isFirst ? zFrontEdge : (zFrontEdge + L.nosing);
        const treadRearZ = isLast ? (-L.depth * 0.5) : zRearEdge;
        const treadD = treadFrontZ - treadRearZ;
        const treadGeo = makeRoundedBox(L.width, L.treadH, treadD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
        const tread = markNamedPart(makeMesh(`step_tread_${i + 1}`, treadGeo, matTrim));
        tread.position.set(0, stepTopY - L.treadH * 0.5, (treadFrontZ + treadRearZ) * 0.5);
        animGroup.add(tread);
        treadGeo.dispose();
        if (isLast) topLandingCap = tread;

        // Chiseled ashlar relief block on each riser face (inboard of side edges)
        const ashlarX = ((i % 2 === 0 ? -1 : 1) * (0.42 + rand() * 0.14));
        const ashlarW = 0.28 + rand() * 0.08;
        const ashlarH = Math.min(0.11, L.stepH * 0.42);
        const ashlarGeo = bakeConvexEdgeHighlight(makeRoundedBox(ashlarW, ashlarH, 0.022, 0.006, 1, smooth));
        const ashlar = makeMesh(`step_ashlar_${i + 1}`, ashlarGeo, matTrim);
        ashlar.position.set(ashlarX, stepTopY - L.treadH - ashlarH * 0.62, riserFrontZ + 0.007);
        ashlar.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(ashlar);
        ashlarGeo.dispose();

        // Recessed bronze guide-light slit on riser center/flank
        const slitX = hasRunner ? (i % 2 === 0 ? -0.56 : 0.56) : 0;
        const slitFrameGeo = makeRoundedBox(0.16, 0.044, 0.018, 0.005, 1, 2.4);
        const slitFrame = makeMesh(`step_slit_frame_${i + 1}`, slitFrameGeo, matBronze);
        slitFrame.position.set(slitX, stepTopY - L.treadH - 0.048, riserFrontZ + 0.005);
        animGroup.add(slitFrame);
        slitFrameGeo.dispose();

        const slitGlowGeo = makeRoundedBox(0.11, 0.018, 0.014, 0.003, 1, 2.2);
        const slitGlow = makeMesh(`step_slit_glow_${i + 1}`, slitGlowGeo, matEmber, false);
        slitGlow.position.set(slitX, stepTopY - L.treadH - 0.048, riserFrontZ + 0.010);
        animGroup.add(slitGlow);
        slitGlowGeo.dispose();
    }

    // 2. Back-3/4 Polish: Vaulted Roman Colosseum under-stair arcade on -Z face
    const rearWallH = L.totalH - L.treadH;
    const rearArcadeGeo = makeRecessedPanel(L.width, rearWallH, L.rearWallD, 0.24, 0.14, 0.010, { face: '-z' });
    const rearArcade = markNamedPart(makeMesh('rear_vault_arcade', rearArcadeGeo, matStone));
    rearArcade.position.set(0, rearWallH * 0.5, -L.depth * 0.5 + L.rearWallD * 0.5);
    animGroup.add(rearArcade);
    rearArcadeGeo.dispose();

    const rearKeystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.11], [0.12, 0.11], [0.08, -0.11], [-0.08, -0.11]],
        0.046, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    const rearKeystone = markNamedPart(makeMesh('rear_arch_keystone', rearKeystoneGeo, matTrim));
    rearKeystone.position.set(0, rearWallH - 0.13, -L.depth * 0.5 - 0.012);
    animGroup.add(rearKeystone);
    rearKeystoneGeo.dispose();

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, rearWallH - 0.04, 0.036, 0.008, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = makeMesh(`rear_pilaster_${tag}`, pilasterGeo, matTrim);
        pil.position.set(sgn * 0.84, (rearWallH - 0.04) * 0.5, -L.depth * 0.5 - 0.010);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    const rearPlinthGeo = makeRoundedBox(L.width - 0.012, 0.14, 0.032, 0.008, 1, smooth);
    const rearPlinth = makeMesh('rear_arcade_plinth', rearPlinthGeo, matTrim);
    rearPlinth.position.set(0, 0.07, -L.depth * 0.5 - 0.008);
    animGroup.add(rearPlinth);
    rearPlinthGeo.dispose();

    // Forged bronze dovetail masonry cramps on top landing
    const crampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.016, 0.044, 0.004, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cramp = makeMesh(`landing_bronze_cramp_${tag}`, crampGeo, matBronze);
        cramp.position.set(sgn * 0.58, L.totalH + 0.005, -L.depth * 0.5 + L.stepD * 0.5);
        animGroup.add(cramp);
    }
    crampGeo.dispose();

    // Carved arena medallion decal (on top landing when runner is off; always on rear keystone)
    if (!hasRunner && topLandingCap) {
        const capD = Math.min(0.24, L.stepD * 0.72);
        mountSurfaceDecal('landing_crest_decal', topLandingCap, matArenaCrest, [capD, capD], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }
    mountSurfaceDecal('rear_keystone_crest', rearKeystone, matArenaCrest, [0.14, 0.14], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 3. Structural Option A: Stepped/Sloped Cheek Walls & Brazier Newels (clamped strictly inside |x| <= 0.996)
    if (sideStyle !== 'none') {
        const cheekPts = [
            [0.92, L.stepH - 0.03],
            [0.92, L.stepH + L.cheekH],
            [-0.92, L.totalH + L.cheekH],
            [-0.92, L.totalH - 0.03]
        ];
        const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.012, { axis: 'x', cornerRadius: 0.012 }));
        const ringGeo = new THREE.TorusGeometry(0.058, 0.013, 6, 14);
        const bossGeo = makeRoundedBox(0.085, 0.085, 0.032, 0.010, 1, 2.4);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const cheek = markNamedPart(makeMesh(`cheek_wall_${tag}`, cheekGeo, matTrim));
            cheek.position.set(sgn * L.cheekCenterX, 0, 0);
            animGroup.add(cheek);

            // Bronze lion-ring mooring hardware on inner cheek face
            const midY = (L.stepH + L.totalH) * 0.5 + L.cheekH * 0.45;
            const boss = makeMesh(`cheek_ring_boss_${tag}`, bossGeo, matBronze);
            boss.position.set(sgn * (L.cheekCenterX - L.cheekW * 0.5 - 0.008), midY, 0);
            boss.rotation.y = sgn * Math.PI * 0.5;
            animGroup.add(boss);

            const ring = makeMesh(`cheek_bronze_ring_${tag}`, ringGeo, matBronze);
            ring.position.set(sgn * (L.cheekCenterX - L.cheekW * 0.5 - 0.026), midY - 0.042, 0);
            ring.rotation.y = Math.PI * 0.5;
            animGroup.add(ring);
        }
        cheekGeo.dispose();
        ringGeo.dispose();
        bossGeo.dispose();
    }

    if (sideStyle === 'brazier_newels') {
        const rBowl = 0.105;
        const bowlProfile = [
            [0.0, 0.0],
            [0.048, 0.0],
            [0.056, 0.024],
            [0.092, 0.064],
            [rBowl, 0.112],
            [0.088, 0.112],
            [0.072, 0.058],
            [0.0, 0.046]
        ];
        const bowlGeo = makeLatheProfile(bowlProfile, 12);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.064, 1));
        const legGeo = makeRoundedBox(0.022, 0.10, 0.022, 0.004, 1, 2.2);

        const newelSpecs = [
            { tag: 'front', z: 0.86, baseY: L.stepH, h: L.cheekH + 0.10, hasBrazier: false },
            { tag: 'rear', z: -0.84, baseY: L.totalH, h: L.cheekH + 0.12, hasBrazier: true }
        ];

        for (const ns of newelSpecs) {
            const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, ns.h + 0.04, 0.22, 0.012, 1, smooth));
            const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.004, 0.056, 0.25, 0.010, 1, smooth));
            for (const sgn of [-1, 1]) {
                const side = sgn > 0 ? 'l' : 'r';
                const topY = ns.baseY + ns.h;
                const pier = markNamedPart(makeMesh(`newel_${ns.tag}_${side}`, pierGeo, matStone));
                pier.position.set(sgn * L.newelCenterX, ns.baseY + ns.h * 0.5 - 0.02, ns.z);
                animGroup.add(pier);

                const cap = makeMesh(`newel_cap_${ns.tag}_${side}`, capGeo, matTrim);
                cap.position.set(sgn * L.newelCenterX, topY + 0.028, ns.z);
                animGroup.add(cap);

                if (ns.hasBrazier) {
                    const bY = topY + 0.052;
                    const bowl = markNamedPart(makeMesh(`brazier_bowl_${side}`, bowlGeo, matIron));
                    bowl.position.set(sgn * L.newelCenterX, bY + 0.048, ns.z);
                    animGroup.add(bowl);

                    for (let li = 0; li < 3; li++) {
                        const ang = (li * Math.PI * 2) / 3 + 0.4;
                        const leg = makeMesh(`brazier_leg_${side}_${li + 1}`, legGeo, matIron);
                        leg.position.set(sgn * L.newelCenterX + Math.cos(ang) * 0.052, bY + 0.042, ns.z + Math.sin(ang) * 0.052);
                        leg.rotation.set(Math.sin(ang) * 0.22, 0, -Math.cos(ang) * 0.22);
                        animGroup.add(leg);
                    }

                    const ember = markNamedPart(makeMesh(`brazier_ember_${side}`, emberGeo, matEmber, false));
                    ember.position.set(sgn * L.newelCenterX, bY + 0.148, ns.z);
                    ember.scale.set(1.0, 0.72, 1.0);
                    animGroup.add(ember);
                } else {
                    const finialGeo = makeLatheProfile([[0, 0], [0.062, 0], [0.052, 0.032], [0.068, 0.072], [0.042, 0.11], [0, 0.12]], 10);
                    const finial = makeMesh(`newel_finial_${side}`, finialGeo, matBronze);
                    finial.position.set(sgn * L.newelCenterX, topY + 0.050, ns.z);
                    animGroup.add(finial);
                    finialGeo.dispose();
                }
            }
            pierGeo.dispose();
            capGeo.dispose();
        }
        bowlGeo.dispose();
        emberGeo.dispose();
        legGeo.dispose();
    }

    // 4. Structural Option B: Ceremonial Arena Cloth Runner + Brass Stair Rods
    if (hasRunner) {
        const rRod = 0.011;
        const rodGeo = new THREE.CylinderGeometry(rRod, rRod, L.runnerW + 0.09, 8);
        rodGeo.rotateZ(Math.PI * 0.5);
        const finialGeo = new THREE.SphereGeometry(0.018, 8, 6);

        for (let i = 0; i < L.stepCount; i++) {
            const isFirst = i === 0;
            const isLast = i === L.stepCount - 1;
            const stepTopY = (i + 1) * L.stepH;
            const zFrontEdge = L.depth * 0.5 - i * L.stepD;
            const zRearEdge = isLast ? (-L.depth * 0.5) : (zFrontEdge - L.stepD);
            const treadFrontZ = isFirst ? zFrontEdge : (zFrontEdge + L.nosing);
            const treadRunD = treadFrontZ - zRearEdge + 0.008;

            const treadClothGeo = makeRoundedBox(L.runnerW, 0.014, treadRunD, 0.004, 1, 2.2);
            const treadCloth = makeMesh(`runner_tread_${i + 1}`, treadClothGeo, matCloth);
            treadCloth.position.set(0, stepTopY + 0.007, (treadFrontZ + zRearEdge) * 0.5 + 0.004);
            animGroup.add(treadCloth);
            treadClothGeo.dispose();

            const dropH = L.stepH + 0.006;
            const dropClothGeo = makeRoundedBox(L.runnerW, dropH, 0.014, 0.004, 1, 2.2);
            const dropCloth = makeMesh(`runner_riser_${i + 1}`, dropClothGeo, matCloth);
            dropCloth.position.set(0, stepTopY - dropH * 0.5 + 0.004, treadFrontZ + 0.009);
            animGroup.add(dropCloth);
            dropClothGeo.dispose();

            if (!isLast) {
                const rod = makeMesh(`runner_brass_rod_${i + 1}`, rodGeo, matBronze);
                rod.position.set(0, stepTopY + 0.022, zRearEdge + 0.024);
                animGroup.add(rod);

                for (const sgn of [-1, 1]) {
                    const fin = makeMesh(`runner_rod_finial_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBronze);
                    fin.position.set(sgn * (L.runnerW * 0.5 + 0.048), stepTopY + 0.022, zRearEdge + 0.024);
                    animGroup.add(fin);
                }
            }
        }
        rodGeo.dispose();
        finialGeo.dispose();
    }

    // 5. Sockets & Analytical Colliders (OBB walkable ramp + solid masonry core)
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_steps'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'modular_steps'] });
    addSocket('front_entry', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_floor', 'character_foot_ik'] });
    addSocket('top_landing', animGroup, [0, L.totalH, -1.0], [0, Math.PI, 0], { accepts: ['modular_floor', 'prop_small'] });

    const slopeAngle = Math.atan2(L.totalH, L.depth);
    const slopeLen = Math.hypot(L.depth, L.totalH);
    addCollider({
        name: 'col_steps_ramp',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.totalH * 0.44, 0],
        rot: [slopeAngle, 0, 0],
        halfExtents: [L.width * 0.5, 0.14, slopeLen * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_steps_rear_core',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.totalH * 0.5, -L.depth * 0.25],
        halfExtents: [L.width * 0.5, L.totalH * 0.5, L.depth * 0.25],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}