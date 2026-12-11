// Asset: demonic_carved_soul_cube | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'demonic_carved_soul_cube',
    name: 'Demonic Carved Soul Cube',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'arcane_relic', 'puzzle_artifact'],
    sceneTags: ['demonic', 'soul', 'cube', 'relic', 'artifact', 'loot', 'pickup', 'dark_fantasy', 'rune', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cubeHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasCornerHorns: { type: 'boolean', group: 'structure', default: true },
        hasOrbitingSigil: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Soul Cube',
            values: { rarity: 'epic', accentColor: '', cubeHeightRatio: 1.0, hasCornerHorns: true, hasOrbitingSigil: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sealed Pocket Box',
            values: { rarity: 'rare', accentColor: '', cubeHeightRatio: 0.85, hasCornerHorns: false, hasOrbitingSigil: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Overlord Soul Monolith',
            values: { rarity: 'legendary', accentColor: '', cubeHeightRatio: 1.20, hasCornerHorns: true, hasOrbitingSigil: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Awakened Night Relic',
            values: { rarity: 'epic', accentColor: '#FF3B6B', cubeHeightRatio: 1.05, hasCornerHorns: true, hasOrbitingSigil: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Brimstone Horned Vessel',
            values: { rarity: 'legendary', accentColor: '#FF9E2C', cubeHeightRatio: 0.90, hasCornerHorns: true, hasOrbitingSigil: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cursed_obsidian_grimoire', 'infernal_soul_lantern', 'bone_inlaid_ritual_chalice', 'abyssal_runestone_key'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cubeHeightRatio = clamp(options.cubeHeightRatio, 0.85, 1.20, 1.0);
    const hasCornerHorns = options.hasCornerHorns !== undefined ? Boolean(options.hasCornerHorns) : true;
    const hasOrbitingSigil = options.hasOrbitingSigil !== undefined ? Boolean(options.hasOrbitingSigil) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ rarity, accentColor, cubeHeightRatio, hasCornerHorns, hasOrbitingSigil, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { stone: '#323846', metal: '#8A95A5', bone: '#C4B7A4', core: '#00E5FF', lens: '#7CE8FF' },
        epic: { stone: '#382C3E', metal: '#C89B4B', bone: '#BFB09A', core: '#FF3B6B', lens: '#FF8AB0' },
        legendary: { stone: '#3A282B', metal: '#D9A443', bone: '#CEBCA0', core: '#FF8A2B', lens: '#FFC478' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const cubeW = 0.22 * S;
    const cubeH = 0.22 * cubeHeightRatio * S;
    const plinthH = 0.042 * S;
    const cubeBotY = plinthH - 0.008 * S;
    const cubeCenterY = cubeBotY + cubeH * 0.5;
    const cubeTopY = cubeBotY + cubeH;
    const halfW = cubeW * 0.5;
    const halfH = cubeH * 0.5;
    const maxCornerHoriz = Math.SQRT2 * (halfW + (hasCornerHorns ? 0.048 * S : 0.020 * S));
    const maxBodyHalfVert = halfH + 0.068 * S;
    const rRingInner = Math.max(maxCornerHoriz, maxBodyHalfVert) + 0.032 * S;

    const L = strictLayout({
        S,
        cubeW,
        cubeH,
        halfW,
        halfH,
        plinthH,
        rPlinthBot: 0.148 * S,
        rPlinthTop: 0.126 * S,
        cubeBotY,
        cubeCenterY,
        cubeTopY,
        bayW: cubeW * 0.64,
        bayH: cubeH * 0.64,
        bayD: 0.022 * S,
        bayRecess: 0.010 * S,
        plaqueW: cubeW * 0.42,
        plaqueH: cubeH * 0.42,
        plaqueD: 0.012 * S,
        bracketSize: 0.046 * S,
        bracketThick: 0.014 * S,
        rCollarOuter: 0.066 * S,
        rCollarInner: 0.044 * S,
        collarH: 0.026 * S,
        rCore: 0.032 * S,
        rStud: 0.0075 * S,
        rRingInner,
        rRingOuter: rRingInner + 0.022 * S,
        ringThick: 0.010 * S,
        hasCornerHorns,
        hasOrbitingSigil
    });

    const matObsidian = makeMat('mat_soul_obsidian', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'stone',
        aoMode: 'cool',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matMetal = makeMat('mat_soul_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matRingMetal = makeMat('mat_soul_ring_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matBone = makeMat('mat_soul_bone', 'secondary_trim', {
        color: pal.bone,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'horn_bone',
        aoMode: 'warm'
    });
    const matCore = makeMat('mat_soul_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true,
        aoAxis: 'uniform'
    });
    const matLens = makeMat('mat_soul_lens', 'glass_clear', {
        color: pal.lens,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.44,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matSigilDecal = makeCanvasDecal('mat_soul_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;

        ctx.fillStyle = '#241D2A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.bone;
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        // Labyrinthine star-glyph carving
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a1 = (i * Math.PI) / 3 - Math.PI * 0.5;
            const a2 = ((i + 2) * Math.PI) / 3 - Math.PI * 0.5;
            ctx.moveTo(cx + Math.cos(a1) * r * 0.68, cy + Math.sin(a1) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a2) * r * 0.68, cy + Math.sin(a2) * r * 0.68);
        }
        ctx.stroke();

        // Central eye sigil
        ctx.fillStyle = '#19131F';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.24, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.22, cy);
        ctx.quadraticCurveTo(cx, cy - r * 0.18, cx + r * 0.22, cy);
        ctx.quadraticCurveTo(cx, cy + r * 0.18, cx - r * 0.22, cy);
        ctx.stroke();

        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.ellipse(cx, cy, r * 0.055, r * 0.13, 0, 0, Math.PI * 2);
        ctx.fill();

        // Carved arcane border numerals
        ctx.fillStyle = pal.bone;
        ctx.font = `bold ${Math.round(w * 0.075)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const glyphs = ['I', 'V', 'X', 'M'];
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            ctx.fillText(glyphs[i], cx + Math.cos(a) * r * 0.81, cy + Math.sin(a) * r * 0.81, w * 0.12);
        }
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.48,
        metalness: 0.12,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.55 : 0.14,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_soul_obsidian) matByName.mat_soul_obsidian.color.set(p.stone);
        if (matByName.mat_soul_metal) matByName.mat_soul_metal.color.set(p.metal);
        if (matByName.mat_soul_ring_metal) matByName.mat_soul_ring_metal.color.set(p.metal);
        if (matByName.mat_soul_bone) matByName.mat_soul_bone.color.set(p.bone);
        if (matByName.mat_soul_lens) matByName.mat_soul_lens.color.set(p.lens);
        if (matByName.mat_soul_core) {
            matByName.mat_soul_core.color.set(g);
            setDayEmissive(matByName.mat_soul_core, g, 0.42);
            setNightEmissive(matByName.mat_soul_core, g, 1.45);
        }
        if (matByName.mat_soul_sigil_decal) {
            setDayEmissive(matByName.mat_soul_sigil_decal, g, 0.14);
            setNightEmissive(matByName.mat_soul_sigil_decal, g, 0.55);
        }
    });

    // 1. Stepped Ritual Stone Plinth & 4 Forged Cradle Claws
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthH * 0.42],
        [L.rPlinthTop * 1.06, L.plinthH * 0.56],
        [L.rPlinthTop, L.plinthH],
        [0, L.plinthH]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('soul_cube_plinth', plinthGeo, matObsidian)));
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthTop * 0.94, L.plinthH * 0.44],
        [L.rPlinthBot * 1.03, L.plinthH * 0.48],
        [L.rPlinthBot * 1.03, L.plinthH * 0.62],
        [L.rPlinthTop * 0.94, L.plinthH * 0.66]
    ], 8));
    animGroup.add(makeMesh('plinth_metal_band', plinthTrimGeo, matMetal));
    plinthTrimGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const rCorner = Math.SQRT2 * L.halfW;
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [c * (L.rPlinthBot * 0.88), L.plinthH * 0.25, s * (L.rPlinthBot * 0.88)],
            [c * (rCorner + 0.016 * S), L.cubeBotY + 0.014 * S, s * (rCorner + 0.016 * S)],
            [c * (rCorner + 0.008 * S), L.cubeBotY + 0.052 * S, s * (rCorner + 0.008 * S)],
            [c * (rCorner - 0.010 * S), L.cubeBotY + 0.058 * S, s * (rCorner - 0.010 * S)]
        ], [0.014 * S, 0.013 * S, 0.010 * S, 0.006 * S], 10, 6, { profile: 'd_trim' }));
        animGroup.add(makeMesh(`plinth_cradle_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();
    }

    // 2. Primary Carved Obsidian Cube Body
    const coreBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cubeW, L.cubeH, L.cubeW, 0.016 * S, 2, 2.35));
    const coreBoxMesh = makeMesh('soul_cube_body', coreBoxGeo, matObsidian);
    coreBoxMesh.position.set(0, L.cubeCenterY, 0);
    animGroup.add(markNamedPart(coreBoxMesh));
    coreBoxGeo.dispose();

    // 3. Four Side Recessed Carved Bays, Soul Veins, Sigil Plaques & 512px Decals
    const sideDefs = [
        { tag: 'front', face: '+z', axis: 'z', sgn: 1 },
        { tag: 'back', face: '-z', axis: 'z', sgn: -1 },
        { tag: 'left', face: '+x', axis: 'x', sgn: 1 },
        { tag: 'right', face: '-x', axis: 'x', sgn: -1 }
    ];
    const decalDiam = Math.min(L.plaqueW, L.plaqueH) * 0.88;
    const boneBarH = L.bayH * 0.72;
    const boneBarThick = 0.012 * S;

    for (const sd of sideDefs) {
        const isZ = sd.axis === 'z';
        const bayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            isZ ? L.bayW : L.bayD,
            L.bayH,
            isZ ? L.bayD : L.bayW,
            0.018 * S,
            L.bayRecess,
            0.003 * S,
            { upAxis: sd.face }
        ));
        const bayMesh = makeMesh(`cube_carved_bay_${sd.tag}`, bayGeo, matObsidian);
        const bayDist = L.halfW + L.bayD * 0.5 - 0.006 * S;
        bayMesh.position.set(isZ ? 0 : sd.sgn * bayDist, L.cubeCenterY, isZ ? sd.sgn * bayDist : 0);
        animGroup.add(bayMesh);
        bayGeo.dispose();

        // Recessed localized glowing rune cross channels
        const veinSpan = L.bayW * 0.74;
        const veinV = L.bayH * 0.74;
        const veinThick = 0.009 * S;
        const veinDepth = 0.008 * S;
        const veinDist = L.halfW + L.bayD - L.bayRecess - 0.004 * S;

        const veinHGeo = makeRoundedBox(isZ ? veinSpan : veinDepth, veinThick, isZ ? veinDepth : veinSpan, 0.002 * S, 1, 2.2);
        const veinHMesh = makeMesh(`soul_vein_h_${sd.tag}`, veinHGeo, matCore, false);
        veinHMesh.position.set(isZ ? 0 : sd.sgn * veinDist, L.cubeCenterY, isZ ? sd.sgn * veinDist : 0);
        animGroup.add(veinHMesh);
        veinHGeo.dispose();

        const veinVGeo = makeRoundedBox(isZ ? veinThick : veinDepth, veinV, isZ ? veinDepth : veinThick, 0.002 * S, 1, 2.2);
        const veinVMesh = makeMesh(`soul_vein_v_${sd.tag}`, veinVGeo, matCore, false);
        veinVMesh.position.set(isZ ? 0 : sd.sgn * veinDist, L.cubeCenterY, isZ ? sd.sgn * veinDist : 0);
        animGroup.add(veinVMesh);
        veinVGeo.dispose();

        // Central raised carved medallion plaque hosting the 512px circular sigil decal
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            isZ ? L.plaqueW : L.plaqueD,
            L.plaqueH,
            isZ ? L.plaqueD : L.plaqueW,
            0.004 * S,
            2,
            2.4
        ));
        const plaqueMesh = makeMesh(`sigil_plaque_${sd.tag}`, plaqueGeo, matBone);
        const plaqueDist = L.halfW + L.bayD - L.bayRecess + L.plaqueD * 0.5 - 0.002 * S;
        plaqueMesh.position.set(isZ ? 0 : sd.sgn * plaqueDist, L.cubeCenterY, isZ ? sd.sgn * plaqueDist : 0);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal(`sigil_decal_${sd.tag}`, plaqueMesh, matSigilDecal, [decalDiam, decalDiam], {
            face: sd.face,
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        // Twin carved bone inlay vertical bars flanking each bay
        for (const [bIdx, sideSgn] of [-1, 1].entries()) {
            const lat = sideSgn * (L.bayW * 0.5 + 0.011 * S);
            const barDist = L.halfW + 0.004 * S;
            const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(
                isZ ? boneBarThick : 0.012 * S,
                boneBarH,
                isZ ? 0.012 * S : boneBarThick,
                0.003 * S,
                1,
                2.2
            ));
            const barMesh = makeMesh(`bone_inlay_${sd.tag}_${bIdx + 1}`, barGeo, matBone);
            barMesh.position.set(isZ ? lat : sd.sgn * barDist, L.cubeCenterY, isZ ? sd.sgn * barDist : lat);
            animGroup.add(barMesh);
            barGeo.dispose();
        }
    }

    // 4. Front Hero Asymmetry: Horned Lock Clasp & Soul-Eye Seal on +Z Top Rim
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.022 * S, 0.005 * S, 2, 2.3));
    const claspMesh = makeMesh('front_lock_clasp', claspGeo, matMetal);
    claspMesh.position.set(0, L.cubeTopY - 0.022 * S, L.halfW + 0.014 * S);
    animGroup.add(markNamedPart(claspMesh));
    claspGeo.dispose();

    const claspGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
    const claspGem = makeMesh('front_clasp_soul_eye', claspGemGeo, matCore, false);
    claspGem.position.set(0, L.cubeTopY - 0.022 * S, L.halfW + 0.025 * S);
    claspGem.scale.set(0.85, 1.15, 0.65);
    animGroup.add(claspGem);
    claspGemGeo.dispose();

    // Back-3/4 Asymmetry: Forged Binding Ring & Hanging Carved Bone Talisman on -Z/-X Corner
    const ringAnchorX = -L.halfW * 0.56;
    const ringAnchorY = L.cubeTopY - 0.030 * S;
    const ringAnchorZ = -(L.halfW + 0.016 * S);
    const loopPts = [];
    for (let k = 0; k <= 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        loopPts.push([
            ringAnchorX + Math.cos(a) * 0.016 * S,
            ringAnchorY - 0.012 * S + Math.sin(a) * 0.016 * S,
            ringAnchorZ - 0.004 * S
        ]);
    }
    const loopGeo = makeTaperedTube(loopPts, 0.0045 * S, 12, 6, { closed: true });
    animGroup.add(makeMesh('rear_binding_ring', loopGeo, matMetal));
    loopGeo.dispose();

    const talismanGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.052 * S, 0.010 * S, 0.003 * S, 1, 2.4));
    const talismanMesh = makeMesh('rear_bone_talisman', talismanGeo, matBone);
    talismanMesh.position.set(ringAnchorX, ringAnchorY - 0.048 * S, ringAnchorZ - 0.004 * S);
    talismanMesh.rotation.set(0.06, 0.04, (rand() - 0.5) * 0.10);
    animGroup.add(markNamedPart(talismanMesh));
    talismanGeo.dispose();

    // 5. Eight Forged Corner Brackets & Chunky 1.5x Rivets
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bracketSize, L.bracketSize, L.bracketSize, 0.007 * S, 2, 2.3));
    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    let cornerIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            for (const sz of [-1, 1]) {
                cornerIdx += 1;
                const bx = sx * (L.halfW - L.bracketSize * 0.5 + 0.010 * S);
                const by = L.cubeCenterY + sy * (L.halfH - L.bracketSize * 0.5 + 0.010 * S);
                const bz = sz * (L.halfW - L.bracketSize * 0.5 + 0.010 * S);
                const brMesh = makeMesh(`corner_bracket_${cornerIdx}`, bracketGeo, matMetal);
                brMesh.position.set(bx, by, bz);
                animGroup.add(brMesh);

                const stud = makeMesh(`corner_rivet_${cornerIdx}`, studGeo, matBone);
                stud.position.set(
                    sx * (L.halfW + 0.011 * S),
                    L.cubeCenterY + sy * (L.halfH - L.bracketSize * 0.35),
                    sz * (L.halfW + 0.011 * S)
                );
                animGroup.add(stud);
            }
        }
    }
    bracketGeo.dispose();
    studGeo.dispose();

    // 6. Optional Sculpted Demonic Corner Horns (Structure Knob)
    if (L.hasCornerHorns) {
        let hornIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                hornIdx += 1;
                const tiltJitter = (rand() - 0.5) * 0.006 * S;
                const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube([
                    [sx * (L.halfW - 0.004 * S), L.cubeTopY - 0.008 * S, sz * (L.halfW - 0.004 * S)],
                    [sx * (L.halfW + 0.022 * S), L.cubeTopY + 0.026 * S, sz * (L.halfW + 0.022 * S)],
                    [sx * (L.halfW + 0.040 * S + tiltJitter), L.cubeTopY + 0.064 * S, sz * (L.halfW + 0.040 * S)],
                    [sx * (L.halfW + 0.024 * S + tiltJitter), L.cubeTopY + 0.096 * S, sz * (L.halfW + 0.024 * S)]
                ], [0.016 * S, 0.013 * S, 0.008 * S, 0.0025 * S], 12, 6, { profile: 'd_trim' }));
                animGroup.add(markNamedPart(makeMesh(`demonic_corner_horn_${hornIdx}`, hornGeo, matMetal)));
                hornGeo.dispose();
            }
        }
    }

    // 7. Top Soul Containment Aperture & Animated Core Crystal (`core_pivot`)
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cubeTopY - 0.008 * S],
        [L.rCollarOuter, L.cubeTopY - 0.008 * S],
        [L.rCollarOuter * 0.96, L.cubeTopY + L.collarH * 0.65],
        [L.rCollarOuter * 0.82, L.cubeTopY + L.collarH],
        [L.rCollarInner, L.cubeTopY + L.collarH],
        [L.rCollarInner, L.cubeTopY + 0.004 * S],
        [0, L.cubeTopY + 0.004 * S]
    ], 8));
    animGroup.add(markNamedPart(makeMesh('top_soul_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const boneCrownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollarInner * 0.96, L.cubeTopY + L.collarH - 0.003 * S],
        [L.rCollarOuter * 0.85, L.cubeTopY + L.collarH - 0.003 * S],
        [L.rCollarOuter * 0.78, L.cubeTopY + L.collarH + 0.009 * S],
        [L.rCollarInner * 0.96, L.cubeTopY + L.collarH + 0.009 * S]
    ], 8));
    animGroup.add(makeMesh('top_bone_crown_ring', boneCrownGeo, matBone));
    boneCrownGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [c * (L.rCollarOuter * 0.84), L.cubeTopY + L.collarH * 0.5, s * (L.rCollarOuter * 0.84)],
            [c * (L.rCollarOuter * 0.92), L.cubeTopY + L.collarH + 0.028 * S, s * (L.rCollarOuter * 0.92)],
            [c * (L.rCollarInner * 0.86), L.cubeTopY + L.collarH + 0.056 * S, s * (L.rCollarInner * 0.86)]
        ], [0.009 * S, 0.007 * S, 0.003 * S], 8, 6, { profile: 'd_trim' }));
        animGroup.add(makeMesh(`top_containment_prong_${i + 1}`, prongGeo, matMetal));
        prongGeo.dispose();
    }

    const lensGeo = makeFaceted(new THREE.SphereGeometry(L.rCollarInner * 0.95, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.55));
    const lensMesh = makeMesh('top_containment_lens', lensGeo, matLens, false);
    lensMesh.position.set(0, L.cubeTopY + L.collarH * 0.55, 0);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.cubeTopY + L.collarH + 0.026 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.0 }
    });
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const crystalMesh = makeMesh('trapped_soul_crystal', crystalGeo, matCore, false);
    crystalMesh.scale.set(0.84, 1.32, 0.84);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(crystalMesh));
    crystalGeo.dispose();

    // 8. Optional Orbiting Inscribed Sigil Halo (`ring_1_pivot`, Structure Knob)
    if (L.hasOrbitingSigil) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.cubeCenterY + 0.012 * S, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.26, 0, -0.18], pos: [0, 0, 0] });

        const haloGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingInner, -L.ringThick * 0.5],
            [L.rRingOuter, -L.ringThick * 0.35],
            [L.rRingOuter, L.ringThick * 0.35],
            [L.rRingInner, L.ringThick * 0.5],
            [L.rRingInner, -L.ringThick * 0.5]
        ], 24));
        const haloMesh = makeMesh('orbiting_sigil_ring', haloGeo, matRingMetal);
        haloMesh.userData.allowFloat = true;
        ringOffset.add(markNamedPart(haloMesh));
        haloGeo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
        const rMid = (L.rRingInner + L.rRingOuter) * 0.5;
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const nodeMesh = makeMesh(`sigil_ring_gem_${i + 1}`, nodeGeo, matCore, false);
            nodeMesh.position.set(Math.cos(a) * rMid, 0, Math.sin(a) * rMid);
            nodeMesh.scale.set(0.9, 1.3, 0.9);
            nodeMesh.userData.allowFloat = true;
            ringOffset.add(nodeMesh);
        }
        nodeGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cubeCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_soul_cube_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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