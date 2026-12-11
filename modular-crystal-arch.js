// Asset: modular_crystal_arch | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked modular crystal archway with sculpted spandrel, faceted quartz clusters & rune plaques.
export const meta = {
    id: 'modular_crystal_arch',
    name: 'Modular Crystal Arch',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'walkable_archway', 'tiling_wall'],
    sceneTags: ['dungeon', 'crystal', 'arch', 'modular', 'arcane', 'fantasy', 'cave'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_obsidian', options: ['amethyst_obsidian', 'glacial_quartz', 'emerald_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        archStyle: { type: 'select', group: 'structure', default: 'pointed_gothic', options: ['pointed_gothic', 'round_roman', 'crystalline_hex'] },
        crystalDensity: { type: 'select', group: 'structure', default: 'balanced', options: ['minimal', 'balanced', 'overgrown'] },
        hasRuneBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Sanctum Arch',
            values: { colorway: 'amethyst_obsidian', accentColor: '', wallHeight: 3.0, archStyle: 'pointed_gothic', crystalDensity: 'balanced', hasRuneBrazier: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Crystal Arch',
            values: { colorway: 'amethyst_obsidian', accentColor: '', wallHeight: 2.6, archStyle: 'round_roman', crystalDensity: 'minimal', hasRuneBrazier: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Glacial Spire Arch',
            values: { colorway: 'glacial_quartz', accentColor: '', wallHeight: 3.4, archStyle: 'crystalline_hex', crystalDensity: 'overgrown', hasRuneBrazier: true, nightMode: false }
        },
        night_or_state: {
            label: 'Luminous Arcane Night',
            values: { colorway: 'amethyst_obsidian', accentColor: '#00E5FF', wallHeight: 3.0, archStyle: 'pointed_gothic', crystalDensity: 'overgrown', hasRuneBrazier: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Emerald Cavern Arch',
            values: { colorway: 'emerald_ruin', accentColor: '#3FB950', wallHeight: 3.2, archStyle: 'round_roman', crystalDensity: 'balanced', hasRuneBrazier: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_crystal_wall', 'modular_crystal_pillar', 'crystal_brazier_pedestal', 'arcane_crystal_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_obsidian', 'glacial_quartz', 'emerald_ruin'], 'amethyst_obsidian');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const archStyle = pick(options.archStyle, ['pointed_gothic', 'round_roman', 'crystalline_hex'], 'pointed_gothic');
    const crystalDensity = pick(options.crystalDensity, ['minimal', 'balanced', 'overgrown'], 'balanced');
    const hasRuneBrazier = options.hasRuneBrazier !== undefined ? Boolean(options.hasRuneBrazier) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, archStyle, crystalDensity, hasRuneBrazier, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_obsidian: { stone: '#4B5060', trim: '#353947', metal: '#C89B4B', crystal: '#8B4CE6', glow: '#D47BFF' },
        glacial_quartz: { stone: '#68798A', trim: '#4A5969', metal: '#B8C4D0', crystal: '#5CC8FF', glow: '#00E5FF' },
        emerald_ruin: { stone: '#58665E', trim: '#3D4942', metal: '#B8924A', crystal: '#32B87A', glow: '#4DF59B' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_obsidian;
    const glowHex = resolveHex(accentColor, pal.glow);

    const archRiseVal = archStyle === 'pointed_gothic' ? 0.64 : (archStyle === 'crystalline_hex' ? 0.56 : 0.54);
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.22,
        archW: 1.12,
        archSpringY: wallHeight - 0.22 - archRiseVal - 0.34,
        archRise: archRiseVal,
        archCrownY: wallHeight - 0.22 - 0.34,
        sidePierW: (2.0 - 1.12) * 0.5,
        smoothness: roleProfile.smoothness || 2.5
    });

    const rStone = Math.max(0.84, roleProfile.roughnessLadder ? roleProfile.roughnessLadder.primary : 0.88);
    const rMetal = Math.min(0.32, roleProfile.roughnessLadder ? roleProfile.roughnessLadder.metal : 0.28);

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', {
        color: pal.stone, roughness: rStone, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_arch_trim', 'stone_mineral', {
        color: pal.trim, roughness: Math.max(0.82, rStone - 0.04), metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_arch_metal', 'metal_hardware', {
        color: pal.metal, roughness: rMetal, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_arch_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.22, hdrMetalness: 0.35,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 0.22 : 0.06,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.22
    });
    const matCrystalCore = makeMat('mat_arch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_arch_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(26, 30, 40, 0.86)';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.72, h * 0.5);
        ctx.lineTo(w * 0.5, h - 42);
        ctx.lineTo(w * 0.28, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 68);
        ctx.lineTo(w * 0.5, h - 68);
        ctx.moveTo(w * 0.36, h * 0.5);
        ctx.lineTo(w * 0.64, h * 0.5);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CRYSTAL', w * 0.5, h - 26, w - 56);
    }, {
        size: 256, roughness: 0.42, metalness: 0.25, alphaTest: 0.2,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_obsidian;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_metal) matByName.mat_arch_metal.color.set(p.metal);
        if (matByName.mat_arch_crystal) {
            matByName.mat_arch_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_arch_crystal, p.crystal, 0.06);
            setNightEmissive(matByName.mat_arch_crystal, p.crystal, 0.22);
        }
        if (matByName.mat_arch_glow) {
            matByName.mat_arch_glow.color.set(g);
            setDayEmissive(matByName.mat_arch_glow, g, 0.40);
            setNightEmissive(matByName.mat_arch_glow, g, 1.55);
        }
        if (matByName.mat_arch_rune_decal) {
            setDayEmissive(matByName.mat_arch_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_arch_rune_decal, g, 0.95);
        }
    });

    const evalArchCurveY = (uNorm) => {
        const u = Math.max(-1, Math.min(1, uNorm));
        if (archStyle === 'pointed_gothic') {
            return L.archSpringY + L.archRise * Math.pow(1 - Math.abs(u), 0.72);
        }
        if (archStyle === 'crystalline_hex') {
            const au = Math.abs(u);
            if (au <= 0.34) return L.archSpringY + L.archRise;
            return L.archSpringY + L.archRise * (1 - (au - 0.34) / 0.66);
        }
        return L.archSpringY + L.archRise * Math.sqrt(Math.max(0, 1 - u * u));
    };

    const makeCrystalShardGeo = (rBase, hShard) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase, 0],
            [rBase * 0.92, hShard * 0.68],
            [0, hShard]
        ], 6);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.16);
    };

    const pierNodesL = [];
    const pierNodesR = [];
    const lintelNodes = [];

    const pierBodyH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierBodyH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.014, 1, L.smoothness);
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.archSpringY - 0.02, L.wallD + 0.068, 0.014, 1, L.smoothness));
    const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.11, L.wallD + 0.096, 0.014, 1, L.smoothness));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(pierX, pierBodyH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
        pilaster.position.set(sgn * (L.archW * 0.5 + 0.055), (L.archSpringY - 0.02) * 0.5, 0);
        animGroup.add(pilaster);

        const capital = markNamedPart(makeMesh(`wall_capital_${tag}`, capitalGeo, matMetal));
        capital.position.set(sgn * (L.archW * 0.5 + 0.065), L.archSpringY - 0.02, 0);
        animGroup.add(capital);

        if (sgn > 0) pierNodesL.push(pier, dado, pilaster);
        else pierNodesR.push(pier, dado, pilaster);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    pilasterGeo.dispose();
    capitalGeo.dispose();

    const spandrelTopY = pierBodyH;
    const spandrelPts = [
        [-L.archW * 0.5, spandrelTopY],
        [L.archW * 0.5, spandrelTopY],
        [L.archW * 0.5, L.archSpringY]
    ];
    const curveSteps = 12;
    for (let i = 1; i < curveSteps; i++) {
        const u = 1 - (2 * i) / curveSteps;
        spandrelPts.push([u * L.archW * 0.5, evalArchCurveY(u)]);
    }
    spandrelPts.push([-L.archW * 0.5, L.archSpringY]);

    const spandrelGeo = makeBeveledExtrude(spandrelPts, L.wallD - 0.016, 0.008, { axis: 'z', cornerRadius: 0.004 });
    const spandrelMesh = markNamedPart(makeMesh('wall_arch_spandrel', spandrelGeo, matStone));
    spandrelMesh.position.set(0, 0, 0);
    animGroup.add(spandrelMesh);
    lintelNodes.push(spandrelMesh);
    spandrelGeo.dispose();

    const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }), matTrim));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);
    lintelNodes.push(cornice);

    const subMold = makeMesh('wall_cornice_molding', bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.024, 0.055, L.wallD + 0.108, 0.010, 1, L.smoothness)), matMetal);
    subMold.position.set(0, L.wallH - L.corniceH - 0.028, 0);
    animGroup.add(subMold);

    const voussoirGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.16, L.wallD + 0.052, 0.012, 1, L.smoothness));
    const voussoirUs = [-0.84, -0.56, -0.28, 0.28, 0.56, 0.84];
    for (let i = 0; i < voussoirUs.length; i++) {
        const u = voussoirUs[i];
        const vx = u * (L.archW * 0.5 + 0.02);
        const vy = evalArchCurveY(u) + 0.04;
        const dy = evalArchCurveY(Math.min(1, u + 0.04)) - evalArchCurveY(Math.max(-1, u - 0.04));
        const dx = 0.08 * (L.archW * 0.5 + 0.02);
        const ang = Math.atan2(dy, dx);
        const vMesh = makeMesh(`arch_voussoir_${i + 1}`, voussoirGeo, matTrim);
        vMesh.position.set(vx, vy, 0);
        vMesh.rotation.z = ang;
        animGroup.add(vMesh);
    }
    voussoirGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.13, 0.15], [0.13, 0.15], [0.09, -0.15], [-0.09, -0.15]], L.wallD + 0.072, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const keystoneBezel = markNamedPart(makeMesh('arch_keystone_bezel', bezelGeo, matMetal));
    keystoneBezel.position.set(0, L.archCrownY + 0.05, 0);
    animGroup.add(keystoneBezel);
    bezelGeo.dispose();

    const keyCrystalGeo = makeCrystalShardGeo(0.068, 0.24);
    for (const zSgn of [1, -1]) {
        const zTag = zSgn > 0 ? 'f' : 'b';
        const kc = markNamedPart(makeMesh(`arch_keystone_crystal_${zTag}`, keyCrystalGeo, matCrystal));
        kc.position.set(0, L.archCrownY + 0.04, zSgn * (L.wallD * 0.5 + 0.018));
        kc.rotation.x = zSgn * 0.42;
        animGroup.add(kc);

        const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056, 0)), 0.14);
        const core = makeMesh(`arch_keystone_core_${zTag}`, coreGeo, matCrystalCore, false);
        core.position.set(0, L.archCrownY + 0.05, zSgn * (L.wallD * 0.5 + 0.042));
        core.scale.set(0.85, 1.35, 0.65);
        animGroup.add(core);
        coreGeo.dispose();
    }
    keyCrystalGeo.dispose();

    const ashlarSpecs = [
        [-0.78, 0.92, L.wallD * 0.5 + 0.008],
        [0.76, 1.36, L.wallD * 0.5 + 0.008],
        [-0.76, 1.32, -(L.wallD * 0.5 + 0.008)],
        [0.78, 0.88, -(L.wallD * 0.5 + 0.008)]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.14, 0.026, 0.008, 1, L.smoothness);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        a.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(a);
    }
    ashlarGeo.dispose();

    mountSurfaceDecal('rune_plaque_front', spandrelMesh, matRuneDecal, [0.34, 0.22], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, (L.wallH - L.corniceH - (L.archCrownY + 0.05)) * 0.12]
    });
    mountSurfaceDecal('rune_plaque_back', spandrelMesh, matRuneDecal, [0.34, 0.22], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [0, (L.wallH - L.corniceH - (L.archCrownY + 0.05)) * 0.12]
    });

    const shardLargeGeo = makeCrystalShardGeo(0.068, 0.42);
    const shardMedGeo = makeCrystalShardGeo(0.052, 0.30);
    const shardSmallGeo = makeCrystalShardGeo(0.036, 0.20);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const baseX = sgn * 0.74;
        const c1 = markNamedPart(makeMesh(`base_crystal_${tag}_1`, shardLargeGeo, matCrystal));
        c1.position.set(baseX, L.dadoH - 0.04, L.wallD * 0.5 - 0.01);
        c1.rotation.set(0.26, rand() * 0.25, -sgn * 0.18);
        animGroup.add(c1);

        const c2 = makeMesh(`base_crystal_${tag}_2`, shardMedGeo, matCrystalCore, false);
        c2.position.set(baseX - sgn * 0.08, L.dadoH - 0.04, -(L.wallD * 0.5 - 0.01));
        c2.rotation.set(-0.24, rand() * 0.25, -sgn * 0.14);
        animGroup.add(c2);

        if (crystalDensity === 'balanced' || crystalDensity === 'overgrown') {
            const c3 = makeMesh(`mid_crystal_${tag}_1`, shardMedGeo, matCrystal);
            c3.position.set(sgn * 0.76, L.archSpringY + 0.02, L.wallD * 0.5 - 0.015);
            c3.rotation.set(0.32, 0.18 * sgn, -sgn * 0.24);
            animGroup.add(c3);

            const c4 = makeMesh(`crown_crystal_${tag}_1`, shardMedGeo, matCrystal);
            c4.position.set(sgn * 0.62, L.wallH - 0.03, 0.02 * sgn);
            c4.rotation.set(0.08 * sgn, 0.3, -sgn * 0.22);
            animGroup.add(c4);

            const c5 = makeMesh(`mid_crystal_back_${tag}`, shardSmallGeo, matCrystalCore, false);
            c5.position.set(sgn * 0.78, L.archSpringY + 0.04, -(L.wallD * 0.5 - 0.015));
            c5.rotation.set(-0.30, -0.15 * sgn, -sgn * 0.20);
            animGroup.add(c5);
        }

        if (crystalDensity === 'overgrown') {
            const c6 = makeMesh(`overgrown_spire_${tag}_1`, shardLargeGeo, matCrystal);
            c6.position.set(sgn * 0.84, L.wallH - 0.04, -0.02);
            c6.rotation.set(-0.08, 0.2, -sgn * 0.12);
            animGroup.add(c6);

            const c7 = makeMesh(`overgrown_cluster_${tag}_2`, shardSmallGeo, matCrystalCore, false);
            c7.position.set(sgn * 0.66, L.dadoH - 0.02, L.wallD * 0.5 + 0.01);
            c7.rotation.set(0.44, 0.25, -sgn * 0.30);
            animGroup.add(c7);
        }
    }

    if (crystalDensity === 'overgrown') {
        const apexSpire = markNamedPart(makeMesh('crown_apex_crystal', shardLargeGeo, matCrystalCore, false));
        apexSpire.position.set(0, L.wallH - 0.04, 0);
        animGroup.add(apexSpire);
    }

    if (hasRuneBrazier) {
        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.18, 0.14, 0.012, 1, L.smoothness));
        const bowlGeo = makeLatheProfile([[0, 0], [0.045, 0], [0.088, 0.06], [0.078, 0.075], [0, 0.05]], 8);
        const flameGeo = makeCrystalShardGeo(0.042, 0.15);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 0.76;
            const by = Math.min(L.archSpringY - 0.18, 1.56);
            for (const zSgn of [1, -1]) {
                const zTag = zSgn > 0 ? 'f' : 'b';
                const bracket = markNamedPart(makeMesh(`brazier_bracket_${tag}_${zTag}`, bracketGeo, matMetal));
                bracket.position.set(bx, by, zSgn * (L.wallD * 0.5 + 0.05));
                animGroup.add(bracket);

                const bowl = makeMesh(`brazier_bowl_${tag}_${zTag}`, bowlGeo, matMetal);
                bowl.position.set(bx, by + 0.07, zSgn * (L.wallD * 0.5 + 0.095));
                animGroup.add(bowl);

                const crystalFlame = makeMesh(`brazier_crystal_${tag}_${zTag}`, flameGeo, matCrystalCore, false);
                crystalFlame.position.set(bx, by + 0.11, zSgn * (L.wallD * 0.5 + 0.095));
                animGroup.add(crystalFlame);
            }
        }
        bracketGeo.dispose();
        bowlGeo.dispose();
        flameGeo.dispose();
    }

    shardLargeGeo.dispose();
    shardMedGeo.dispose();
    shardSmallGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + 0.05], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(pierNodesL, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierNodesR, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(lintelNodes, { name: 'col_arch_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}