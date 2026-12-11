// Asset: modular_crystal_pillar | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Arcane Crystal Pillar Colonnade Module (3-Tier Stone Cradle + Faceted Core)

export const meta = {
    id: 'modular_crystal_pillar',
    name: 'Modular Crystal Pillar',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'arcane_beacon', 'tiling_wall'],
    sceneTags: ['dungeon', 'crystal', 'pillar', 'modular', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_crypt', options: ['amethyst_crypt', 'azure_sanctum', 'emerald_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        crystalDensity: { type: 'select', group: 'structure', default: 'clustered', options: ['single', 'clustered', 'overgrown'] },
        hasMetalCage: { type: 'boolean', group: 'structure', default: true },
        hasSideBraziers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Crypt Pillar',
            values: { colorway: 'amethyst_crypt', accentColor: '', wallHeight: 3.0, crystalDensity: 'clustered', hasMetalCage: true, hasSideBraziers: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Crystal Column',
            values: { colorway: 'amethyst_crypt', accentColor: '', wallHeight: 2.6, crystalDensity: 'single', hasMetalCage: false, hasSideBraziers: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Overgrown Sanctum',
            values: { colorway: 'azure_sanctum', accentColor: '', wallHeight: 3.4, crystalDensity: 'overgrown', hasMetalCage: true, hasSideBraziers: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowing Crypt Night',
            values: { colorway: 'amethyst_crypt', accentColor: '#00E5FF', wallHeight: 3.0, crystalDensity: 'overgrown', hasMetalCage: true, hasSideBraziers: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Emerald Ruin Colonnade',
            values: { colorway: 'emerald_ruin', accentColor: '#3FB950', wallHeight: 3.2, crystalDensity: 'clustered', hasMetalCage: false, hasSideBraziers: true, nightMode: false }
        }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'arcane_crystal_altar', 'dungeon_rune_floor_tile', 'crystal_brazier_sconce'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_crypt', 'azure_sanctum', 'emerald_ruin'], 'amethyst_crypt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const crystalDensity = pick(options.crystalDensity, ['single', 'clustered', 'overgrown'], 'clustered');
    const hasMetalCage = options.hasMetalCage !== undefined ? Boolean(options.hasMetalCage) : true;
    const hasSideBraziers = options.hasSideBraziers !== undefined ? Boolean(options.hasSideBraziers) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, crystalDensity, hasMetalCage, hasSideBraziers, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        amethyst_crypt: { stone: '#68717E', trim: '#4B5360', metal: '#B88E4A', crystal: '#8B4CE6', glow: '#D580FF' },
        azure_sanctum: { stone: '#7C8694', trim: '#535C6B', metal: '#C9A252', crystal: '#1FA2E8', glow: '#00E5FF' },
        emerald_ruin: { stone: '#5F6D63', trim: '#434F47', metal: '#9E7B44', crystal: '#2EB872', glow: '#52FF9A' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_crypt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const curbH = 0.22;
    const plinthH = 0.24;
    const drumH = 0.28;
    const capRidgeH = 0.04;
    const lintelH = 0.22;
    const abacusH = 0.14;
    const capitalH = 0.26;
    const shaftBotY = curbH + plinthH + drumH - 0.04;
    const lintelBotY = wallHeight - capRidgeH - lintelH;
    const capitalBotY = lintelBotY - abacusH - capitalH + 0.04;
    const shaftH = capitalBotY - shaftBotY;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        curbH,
        curbD: 0.56,
        plinthW: 0.88,
        plinthH,
        drumH,
        capRidgeH,
        lintelH,
        lintelBotY,
        abacusW: 0.86,
        abacusH,
        capitalH,
        capitalBotY,
        shaftBotY,
        shaftH,
        coreCenterY: shaftBotY + shaftH * 0.5,
        ribOffset: 0.25,
        rCrystalCore: 0.17,
        rRing: 0.35
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: Math.max(0.84, roleProfile.roughnessLadder.primary),
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_pillar_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_crystal_body', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.12,
        metalness: 0.18,
        hdrClearcoat: 0.95,
        hdrClearcoatRoughness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.48 : 0.14,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.48,
        nightUseAccent: true
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_pillar_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#2B303A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(ang) * w * 0.28;
            const py = cy + Math.sin(ang) * w * 0.28;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - w * 0.15);
        ctx.lineTo(cx + w * 0.10, cy);
        ctx.lineTo(cx, cy + w * 0.15);
        ctx.lineTo(cx - w * 0.10, cy);
        ctx.closePath();
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.20,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.2 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.2,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_crypt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_metal) matByName.mat_pillar_metal.color.set(p.metal);
        if (matByName.mat_crystal_body) {
            matByName.mat_crystal_body.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_body, g, 0.14);
            setNightEmissive(matByName.mat_crystal_body, g, 0.48);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(g);
            setDayEmissive(matByName.mat_crystal_core, g, 0.38);
            setNightEmissive(matByName.mat_crystal_core, g, 1.55);
        }
    });

    // 1. 2.000m Grid-Locked Floor Curb & Top Architrave Lintel (Flat X Mating Faces)
    const floorCurb = markNamedPart(makeMesh(
        'pillar_floor_curb',
        makeRoundedBox(L.wallW, L.curbH, L.curbD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    floorCurb.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(floorCurb);

    const topLintel = markNamedPart(makeMesh(
        'pillar_top_lintel',
        makeRoundedBox(L.wallW, L.lintelH, L.curbD, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    topLintel.position.set(0, L.lintelBotY + L.lintelH * 0.5, 0);
    animGroup.add(topLintel);

    const topCapRidge = markNamedPart(makeMesh(
        'pillar_top_cap_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(1.94, L.capRidgeH + 0.01, 0.34, 0.010, 1, 2.5)),
        matStone
    ));
    topCapRidge.position.set(0, L.wallH - (L.capRidgeH + 0.01) * 0.5, 0);
    animGroup.add(topCapRidge);

    // 2. Stepped Pedestal Base, Molded Drum & Cardinal Buttress Spurs
    const plinthLower = markNamedPart(makeMesh(
        'pillar_plinth_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.018, 2, 2.4)),
        matStone
    ));
    plinthLower.position.set(0, L.curbH + L.plinthH * 0.5 - 0.01, 0);
    animGroup.add(plinthLower);

    const baseStepGeo = makeRoundedBox(0.98, 0.14, 0.16, 0.012, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const step = makeMesh(`pillar_base_step_${tag}`, baseStepGeo, matTrim);
        step.position.set(0, 0.07, sgn * (L.plinthW * 0.5 + 0.05));
        animGroup.add(step);
    }
    baseStepGeo.dispose();

    const drumGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.40, 0], [0.40, 0.07], [0.34, 0.12], [0.34, 0.22], [0.37, 0.28], [0, 0.28]
    ], 8));
    const plinthDrum = markNamedPart(makeMesh('pillar_plinth_drum', bakeConvexEdgeHighlight(drumGeo), matTrim));
    plinthDrum.position.set(0, L.curbH + L.plinthH - 0.02, 0);
    plinthDrum.rotation.y = Math.PI / 8;
    animGroup.add(plinthDrum);

    const buttressPts = [[-0.08, 0], [0.16, 0], [0.14, 0.16], [0.04, 0.36], [-0.08, 0.36]];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.14, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    const buttressAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (let i = 0; i < 4; i++) {
        const ang = buttressAngles[i] + Math.PI * 0.25;
        const spur = makeMesh(`pillar_buttress_${i + 1}`, buttressGeo, matTrim);
        spur.position.set(Math.cos(ang) * 0.34, L.curbH + 0.04, Math.sin(ang) * 0.34);
        spur.rotation.y = -ang;
        animGroup.add(spur);
    }
    buttressGeo.dispose();

    // 3. Four Corner Stone Cradle Ribs
    const ribH = L.shaftH + 0.08;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13, ribH, 0.13, 0.014, 1, 2.5));
    const ribCoords = [[-L.ribOffset, L.ribOffset], [L.ribOffset, L.ribOffset], [-L.ribOffset, -L.ribOffset], [L.ribOffset, -L.ribOffset]];
    for (let i = 0; i < 4; i++) {
        const rib = markNamedPart(makeMesh(`pillar_rib_${i + 1}`, ribGeo, matStone));
        rib.position.set(ribCoords[i][0], L.coreCenterY, ribCoords[i][1]);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 4. Sculpted Capital, Abacus, Corbel Brackets & Rune Keystones (Front + Back)
    const capDrumGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.34, 0], [0.36, 0.08], [0.42, 0.18], [0.44, L.capitalH], [0, L.capitalH]
    ], 8));
    const capitalDrum = markNamedPart(makeMesh('pillar_capital_drum', bakeConvexEdgeHighlight(capDrumGeo), matTrim));
    capitalDrum.position.set(0, L.capitalBotY, 0);
    capitalDrum.rotation.y = Math.PI / 8;
    animGroup.add(capitalDrum);

    const capitalAbacus = markNamedPart(makeMesh(
        'pillar_capital_abacus',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, L.abacusH, L.abacusW, 0.016, 2, 2.4)),
        matStone
    ));
    capitalAbacus.position.set(0, L.lintelBotY - L.abacusH * 0.5 + 0.01, 0);
    animGroup.add(capitalAbacus);

    const corbelPts = [[0, 0], [0.54, 0], [0.54, -0.10], [0.22, -0.26], [0, -0.34]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.30, 0.014, { axis: 'z', cornerRadius: 0.014 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`pillar_corbel_${tag}`, corbelGeo, matStone));
        corbel.position.set(sgn * 0.38, L.lintelBotY + 0.02, 0);
        if (sgn < 0) corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.28, 0.08, 0.014, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const face = sgn > 0 ? '+z' : '-z';
        const ks = markNamedPart(makeMesh(`pillar_keystone_${tag}`, keystoneGeo, matTrim));
        ks.position.set(0, L.lintelBotY + L.lintelH * 0.5 - 0.02, sgn * (L.curbD * 0.5 + 0.02));
        animGroup.add(ks);
        mountSurfaceDecal(`pillar_rune_decal_${tag}`, ks, matRuneDecal, [0.18, 0.18], {
            face, shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }
    keystoneGeo.dispose();

    // 5. Central Arcane Crystal Core (`core_pivot` Hardware Contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0.018, bobHz: 0.55 }
    }));

    const coreHalfH = L.shaftH * 0.48;
    const mainCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -coreHalfH],
        [L.rCrystalCore * 0.72, -coreHalfH * 0.68],
        [L.rCrystalCore, -coreHalfH * 0.12],
        [L.rCrystalCore * 0.94, coreHalfH * 0.28],
        [L.rCrystalCore * 0.66, coreHalfH * 0.72],
        [0, coreHalfH]
    ], 6)));
    const mainCrystal = markNamedPart(makeMesh('crystal_core_spire', mainCrystalGeo, matCrystal));
    corePivot.add(mainCrystal);

    const heartH = coreHalfH * 0.42;
    const heartGeo = makeFaceted(makeLatheProfile([
        [0, -heartH], [L.rCrystalCore * 0.56, 0], [0, heartH]
    ], 6));
    const heartMesh = markNamedPart(makeMesh('crystal_heart_inner', heartGeo, matCore, false));
    heartMesh.position.set(0, 0, L.rCrystalCore * 0.62);
    heartMesh.scale.set(0.45, 0.85, 0.45);
    corePivot.add(heartMesh);

    const heartBack = makeMesh('crystal_heart_back', heartGeo, matCore, false);
    heartBack.position.set(0, 0, -L.rCrystalCore * 0.62);
    heartBack.scale.set(0.45, 0.85, 0.45);
    corePivot.add(heartBack);
    heartGeo.dispose();

    // 6. Structural Knob: Crystal Density (`single` | `clustered` | `overgrown`)
    if (crystalDensity !== 'single') {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.068, 0.08], [0.056, 0.28], [0, 0.42]
        ], 6)));
        const baseCount = crystalDensity === 'overgrown' ? 8 : 4;
        for (let i = 0; i < baseCount; i++) {
            const ang = (i / baseCount) * Math.PI * 2 + 0.38;
            const rDist = 0.26 + (i % 2) * 0.07;
            const hScale = 0.72 + (i % 3) * 0.28 + rand() * 0.14;
            const shard = makeMesh(`crystal_base_shard_${i + 1}`, shardGeo, i % 3 === 0 ? matCore : matCrystal);
            shard.position.set(Math.cos(ang) * rDist, L.shaftBotY - 0.04, Math.sin(ang) * rDist);
            shard.rotation.set(Math.sin(ang) * 0.28, ang, -Math.cos(ang) * 0.28);
            shard.scale.set(0.85, hScale, 0.85);
            animGroup.add(shard);
        }

        if (crystalDensity === 'overgrown') {
            for (let i = 0; i < 4; i++) {
                const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
                const upperShard = makeMesh(`crystal_capital_shard_${i + 1}`, shardGeo, matCrystal);
                upperShard.position.set(Math.cos(ang) * 0.26, L.capitalBotY + 0.06, Math.sin(ang) * 0.26);
                upperShard.rotation.set(Math.PI - Math.sin(ang) * 0.32, ang, Math.cos(ang) * 0.32);
                upperShard.scale.set(0.75, 0.82, 0.75);
                animGroup.add(upperShard);
            }
        }
        shardGeo.dispose();
    }

    // 7. Structural Knob: Forged Metal Containment Cage & Rivets (`hasMetalCage`)
    if (hasMetalCage) {
        const ringYOffsets = [L.shaftBotY + L.shaftH * 0.24, L.shaftBotY + L.shaftH * 0.76];
        const ringGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.TorusGeometry(L.rRing, 0.032, 6, 8)));
        const rivetGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.024, 6);
        for (let ri = 0; ri < ringYOffsets.length; ri++) {
            const ry = ringYOffsets[ri];
            const ring = markNamedPart(makeMesh(`pillar_cage_ring_${ri + 1}`, ringGeo, matMetal));
            ring.position.set(0, ry, 0);
            ring.rotation.x = Math.PI * 0.5;
            ring.rotation.z = Math.PI / 8;
            animGroup.add(ring);

            for (let ci = 0; ci < 4; ci++) {
                const ang = (ci / 4) * Math.PI * 2;
                const rivet = makeMesh(`pillar_cage_rivet_${ri + 1}_${ci + 1}`, rivetGeo, matMetal);
                rivet.position.set(Math.cos(ang) * (L.rRing + 0.026), ry, Math.sin(ang) * (L.rRing + 0.026));
                rivet.rotation.z = Math.PI * 0.5;
                rivet.rotation.y = -ang;
                animGroup.add(rivet);
            }
        }
        ringGeo.dispose();
        rivetGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = ribCoords[i];
            const b = ribCoords[(i + 1) % 4];
            makeStrutBetween(
                `pillar_cage_brace_${i + 1}`,
                [a[0], ringYOffsets[0], a[1]],
                [b[0], ringYOffsets[1], b[1]],
                0.016,
                matMetal,
                { embed: 0.02, radialSeg: 6, parent: animGroup }
            );
        }
    }

    // 8. Structural Knob: Flanking Plinth Crystal Braziers (`hasSideBraziers`, strictly |x| <= 0.94)
    if (hasSideBraziers) {
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.58, 0.16, 0.014, 1, 2.5));
        const bowlGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.09, 0], [0.13, 0.10], [0.11, 0.14], [0, 0.14]
        ], 6));
        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.075, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.78;
            const post = markNamedPart(makeMesh(`brazier_post_${tag}`, postGeo, matTrim));
            post.position.set(bx, L.curbH + 0.27, 0);
            animGroup.add(post);

            const bowl = makeMesh(`brazier_bowl_${tag}`, bowlGeo, matMetal);
            bowl.position.set(bx, L.curbH + 0.55, 0);
            animGroup.add(bowl);

            const gem = makeMesh(`brazier_crystal_${tag}`, gemGeo, matCore, false);
            gem.position.set(bx, L.curbH + 0.74, 0);
            gem.scale.set(0.85, 1.35, 0.85);
            animGroup.add(gem);
        }
        postGeo.dispose();
        bowlGeo.dispose();
        gemGeo.dispose();
    }

    // 9. Standard 2m Modular Sockets & Analytical Architecture Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthLower, capitalAbacus, mainCrystal], {
        name: 'col_pillar_column', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([topLintel, topCapRidge], {
        name: 'col_pillar_lintel', type: 'box', parentNode: animGroup, layer: 'architecture'
    });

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