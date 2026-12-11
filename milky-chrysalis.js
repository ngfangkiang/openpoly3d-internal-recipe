// Asset: milky_chrysalis | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted pearlescent milky chrysalis pickup with opaque luminous pupa core,
// mossy botanical cradle, optional spiral silk veil & moth charm, and spore halo.

export const meta = {
    id: 'milky_chrysalis',
    name: 'Milky Chrysalis',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'alchemical_reagent', 'luminous_relic'],
    sceneTags: ['chrysalis', 'cocoon', 'milky', 'pearlescent', 'fantasy', 'nature', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasSilkVeil: { type: 'boolean', group: 'structure', default: true },
        hasSporeHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Opalescent Chrysalis',
            values: { rarity: 'epic', accentColor: '', podPlumpness: 1.0, hasSilkVeil: true, hasSporeHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Silk Pupa',
            values: { rarity: 'rare', accentColor: '', podPlumpness: 0.84, hasSilkVeil: false, hasSporeHalo: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Sovereign Moon Chrysalis',
            values: { rarity: 'legendary', accentColor: '', podPlumpness: 1.20, hasSilkVeil: true, hasSporeHalo: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Bioluminescent Awakening',
            values: { rarity: 'epic', accentColor: '#7CE8FF', podPlumpness: 1.05, hasSilkVeil: true, hasSporeHalo: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rose-Silk Reliquary',
            values: { rarity: 'legendary', accentColor: '#FF8AD4', podPlumpness: 0.92, hasSilkVeil: true, hasSporeHalo: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'glowing_luna_moth_pet', 'enchanted_moss_lantern', 'elven_dewdrop_vial'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCurvedPatch, makeBeveledExtrude, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podPlumpness = clamp(options.podPlumpness, 0.82, 1.22, 1.0);
    const hasSilkVeil = options.hasSilkVeil !== undefined ? Boolean(options.hasSilkVeil) : true;
    const hasSporeHalo = options.hasSporeHalo !== undefined ? Boolean(options.hasSporeHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, podPlumpness, hasSilkVeil, hasSporeHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: {
            shell: '#F2F7FA',
            rib: '#E4EEF2',
            silk: '#F7F4EA',
            core: '#7CE8FF',
            leaf: '#4E9A68',
            moss: '#5D8F52',
            bark: '#6E4F35',
            brass: '#C9B37E',
            dew: '#B8F2FF'
        },
        epic: {
            shell: '#FAF6EE',
            rib: '#F0E6D6',
            silk: '#FFF9EC',
            core: '#FFE29A',
            leaf: '#4A965E',
            moss: '#63944C',
            bark: '#755034',
            brass: '#D9AE5B',
            dew: '#FFF3C4'
        },
        legendary: {
            shell: '#FDF3F7',
            rib: '#F5E2EC',
            silk: '#FFF6F9',
            core: '#FF8AD4',
            leaf: '#3F8E6D',
            moss: '#558C5E',
            bark: '#684535',
            brass: '#E5BC64',
            dew: '#FFD6F0'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rBelly = 0.132 * podPlumpness * S;
    const baseH = 0.068 * S;
    const podBotY = 0.036 * S;
    const podH = 0.345 * S;
    const podTopY = podBotY + podH;

    const L = strictLayout({
        S,
        podPlumpness,
        rBelly,
        rBase: Math.max(0.115 * S, rBelly * 0.92),
        baseH,
        podBotY,
        podH,
        podTopY,
        coreCenterY: podBotY + podH * 0.48,
        rCore: rBelly * 0.56,
        coreH: podH * 0.66,
        rNeck: 0.036 * S,
        stemH: 0.064 * S,
        rHalo: rBelly + 0.048 * S,
        rCharm: 0.028 * S,
        rDew: 0.013 * S
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.podBotY) / L.podH));
        const swell = Math.sin(Math.pow(u, 0.82) * Math.PI);
        const segRipple = 1 + 0.042 * Math.sin(u * Math.PI * 6.0) * Math.sin(u * Math.PI);
        const topPinch = u > 0.85 ? 1 - 0.35 * ((u - 0.85) / 0.15) : 1;
        return (L.rNeck * 0.65 + (L.rBelly - L.rNeck * 0.65) * swell * topPinch) * segRipple;
    };

    const matShell = makeMat('mat_chrysalis_shell', 'glass_clear', {
        color: pal.shell,
        roughness: 0.16,
        metalness: 0.06,
        transparent: true,
        opacity: 0.60,
        side: THREE.FrontSide,
        depthWrite: false,
        clearcoat: 0.78,
        clearcoatRoughness: 0.14
    });

    const matCore = makeMat('mat_pupa_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRib = makeMat('mat_chrysalis_rib', 'primary_surface', {
        color: pal.rib,
        roughness: 0.36,
        metalness: 0.05,
        clearcoat: 0.32,
        clearcoatRoughness: 0.28,
        aoMode: 'warm'
    });

    const matSilk = makeMat('mat_chrysalis_silk', 'cloth_accent', {
        color: pal.silk,
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });

    const matBark = makeMat('mat_cradle_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'bark',
        weathering: roleProfile.weatheringPreset
    });

    const matMoss = makeMat('mat_cradle_moss', 'stone_mineral', {
        color: pal.moss,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'hide_wrinkle',
        aoMode: 'warm'
    });

    const matLeaf = makeMat('mat_chrysalis_leaf', 'organic_skin', {
        color: pal.leaf,
        roughness: 0.46,
        metalness: 0.04,
        aoMode: 'warm'
    });

    const matBrass = makeMat('mat_charm_metal', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });

    const matDew = makeMat('mat_dewdrop', 'secondary_trim', {
        color: pal.dew,
        roughness: 0.08,
        metalness: 0.10,
        clearcoat: 0.90,
        clearcoatRoughness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.65 : 0.12,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    const matCharmDecal = makeCanvasDecal('mat_charm_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#FFF9EC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#C9963B';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = '#D99E3A';
        for (const sgn of [-1, 1]) {
            ctx2d.beginPath();
            ctx2d.ellipse(cx + sgn * w * 0.16, cy - h * 0.04, w * 0.17, h * 0.11, sgn * -0.35, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.ellipse(cx + sgn * w * 0.12, cy + h * 0.12, w * 0.11, h * 0.08, sgn * 0.4, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#6E4F35';
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy + h * 0.02, w * 0.035, h * 0.18, 0, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.15,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.06,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_chrysalis_shell) matByName.mat_chrysalis_shell.color.set(p.shell);
        if (matByName.mat_chrysalis_rib) matByName.mat_chrysalis_rib.color.set(p.rib);
        if (matByName.mat_chrysalis_silk) matByName.mat_chrysalis_silk.color.set(p.silk);
        if (matByName.mat_cradle_bark) matByName.mat_cradle_bark.color.set(p.bark);
        if (matByName.mat_cradle_moss) matByName.mat_cradle_moss.color.set(p.moss);
        if (matByName.mat_chrysalis_leaf) matByName.mat_chrysalis_leaf.color.set(p.leaf);
        if (matByName.mat_charm_metal) matByName.mat_charm_metal.color.set(p.brass);
        if (matByName.mat_pupa_core) {
            matByName.mat_pupa_core.color.set(g);
            setDayEmissive(matByName.mat_pupa_core, g, 0.42);
            setNightEmissive(matByName.mat_pupa_core, g, 1.45);
        }
        if (matByName.mat_dewdrop) {
            matByName.mat_dewdrop.color.set(p.dew);
            setDayEmissive(matByName.mat_dewdrop, g, 0.12);
            setNightEmissive(matByName.mat_dewdrop, g, 0.65);
        }
        if (matByName.mat_charm_sigil) {
            setDayEmissive(matByName.mat_charm_sigil, g, 0.06);
            setNightEmissive(matByName.mat_charm_sigil, g, 0.45);
        }
    });

    // 1. Botanical Mossy Bark Cradle Base (Grounded flat at y = 0)
    const cradlePts = [
        [0, 0],
        [L.rBase * 0.92, 0],
        [L.rBase * 1.05, L.baseH * 0.28],
        [L.rBase * 0.96, L.baseH * 0.72],
        [L.rBase * 0.84, L.baseH * 1.02],
        [L.rBase * 0.64, L.baseH * 0.78],
        [0, L.baseH * 0.52]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile(cradlePts, 18));
    animGroup.add(markNamedPart(makeMesh('chrysalis_cradle_cup', cradleGeo, matBark)));
    cradleGeo.dispose();

    const mossSpecs = [
        [0.42, L.rBase * 0.78, L.baseH * 0.74, 0.044 * S, 1.3, 0.62, 1.05],
        [2.35, L.rBase * 0.82, L.baseH * 0.68, 0.048 * S, 1.25, 0.58, 1.15],
        [4.55, L.rBase * 0.76, L.baseH * 0.72, 0.040 * S, 1.15, 0.60, 1.0]
    ];
    for (let i = 0; i < mossSpecs.length; i++) {
        const [ang, rad, py, mRad, sx, sy, sz] = mossSpecs[i];
        const mossGeo = makeSmoothBlob(mRad, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + i * 7 });
        const moss = makeMesh(`chrysalis_moss_pad_${i + 1}`, mossGeo, matMoss);
        moss.position.set(Math.cos(ang) * rad, py, Math.sin(ang) * rad);
        moss.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        animGroup.add(moss);
        mossGeo.dispose();
    }

    // Hero Asymmetric Back-Left Curled Twig Spur + Bud (back_34 focal interest)
    const twigPts = [
        [-L.rBase * 0.74, L.baseH * 0.35, -L.rBase * 0.45],
        [-L.rBase * 1.18, L.baseH * 0.78, -L.rBase * 0.76],
        [-L.rBase * 1.32, L.baseH * 1.62, -L.rBase * 0.62],
        [-L.rBase * 1.12, L.baseH * 2.25, -L.rBase * 0.28]
    ];
    const twigGeo = makeTaperedTube(twigPts, [0.020 * S, 0.015 * S, 0.010 * S, 0.006 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('chrysalis_twig_spur', twigGeo, matBark)));
    twigGeo.dispose();

    const budGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0.012 * S], [0.012 * S, 0.030 * S], [0, 0.044 * S]
    ], 10);
    const twigBud = makeMesh('chrysalis_twig_bud', budGeo, matLeaf);
    twigBud.position.set(-L.rBase * 1.12, L.baseH * 2.20, -L.rBase * 0.28);
    twigBud.rotation.set(0.28, 0.4, -0.35);
    animGroup.add(twigBud);
    budGeo.dispose();

    // 4 Sculpted Curled Botanical Cradle Leaves
    const leafAngles = [0.28, 1.75, 3.45, 5.05];
    for (let i = 0; i < leafAngles.length; i++) {
        const ang = leafAngles[i];
        const leafLen = (0.115 + (i % 2) * 0.022) * S;
        const leafW = (0.064 + (i % 2) * 0.010) * S;
        const leafGeo = makeCurvedPatch(leafW, leafLen, 0.008 * S, 0.016 * S, 0.022 * S, { segX: 6, segY: 8, oval: 0.92 });
        const leaf = makeMesh(`chrysalis_base_leaf_${i + 1}`, leafGeo, matLeaf);
        const rad = L.rBase * 0.88;
        leaf.position.set(Math.cos(ang) * rad, L.baseH * 0.86, Math.sin(ang) * rad);
        leaf.rotation.order = 'YXZ';
        leaf.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
        leaf.rotation.x = 0.56 + (rand() - 0.5) * 0.08;
        leaf.rotation.z = (rand() - 0.5) * 0.10;
        animGroup.add(leaf);
        leafGeo.dispose();
    }

    // 2. Translucent Milky Pearlescent Outer Chrysalis Shell (Watertight Lathe)
    const shellPairs = [[0, L.podBotY]];
    const shellSteps = 18;
    for (let i = 0; i <= shellSteps; i++) {
        const u = i / shellSteps;
        const y = L.podBotY + u * L.podH;
        const r = i === 0 ? L.rBase * 0.56 : (i === shellSteps ? L.rNeck * 0.72 : evalOuterR(y));
        shellPairs.push([r, y]);
    }
    shellPairs.push([0, L.podTopY + 0.006 * S]);
    const shellGeo = makeLatheProfile(shellPairs, 22);
    animGroup.add(markNamedPart(makeMesh('chrysalis_outer_shell', shellGeo, matShell, false)));
    shellGeo.dispose();

    // 3. Opaque Luminous Inner Pupa Core + Curled Wing Buds on core_pivot
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 5, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    });
    markNamedPart(corePivot);

    const coreHalfH = L.coreH * 0.5;
    const corePairs = [
        [0, -coreHalfH],
        [L.rCore * 0.54, -coreHalfH * 0.72],
        [L.rCore * 0.96, -coreHalfH * 0.16],
        [L.rCore * 0.88, coreHalfH * 0.36],
        [L.rCore * 0.52, coreHalfH * 0.80],
        [0, coreHalfH]
    ];
    const coreGeo = makeLatheProfile(corePairs, 16);
    corePivot.add(markNamedPart(makeMesh('chrysalis_inner_pupa', coreGeo, matCore, false)));
    coreGeo.dispose();

    const wingBudGeo = makeCurvedPatch(L.rCore * 0.95, L.coreH * 0.62, 0.010 * S, 0.022 * S, 0.014 * S, { segX: 6, segY: 6, oval: 0.95 });
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const wingBud = makeMesh(`chrysalis_wing_bud_${side}`, wingBudGeo, matCore, false);
        wingBud.position.set(sgn * L.rCore * 0.72, -coreHalfH * 0.06, L.rCore * 0.24);
        wingBud.rotation.set(0.12, sgn * 0.68, sgn * -0.18);
        corePivot.add(wingBud);
    }
    wingBudGeo.dispose();

    // 4. Sculpted Milky-Ivory Segmentation Ribs (Strict Clearance Outside evalOuterR)
    const ribFracs = [0.24, 0.44, 0.64, 0.82];
    for (let i = 0; i < ribFracs.length; i++) {
        const u = ribFracs[i];
        const ry = L.podBotY + u * L.podH;
        const rInner = evalOuterR(ry) + 0.004 * S;
        const rPeak = rInner + (0.011 - i * 0.0012) * S;
        const halfBandH = 0.012 * S;
        const ribGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rInner * 0.96, ry - halfBandH],
            [rPeak, ry - halfBandH * 0.35],
            [rPeak, ry + halfBandH * 0.35],
            [rInner * 0.96, ry + halfBandH]
        ], 20));
        const rib = makeMesh(`chrysalis_segment_rib_${i + 1}`, ribGeo, matRib);
        rib.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.035;
        animGroup.add(rib);
        ribGeo.dispose();
    }

    // 5. Crown Silk Collar, 4 Calyx Petals & Twisted Cremaster Stem
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.podTopY - 0.012 * S],
        [L.rNeck * 1.28, L.podTopY - 0.008 * S],
        [L.rNeck * 1.42, L.podTopY + 0.012 * S],
        [L.rNeck * 0.92, L.podTopY + 0.026 * S],
        [0, L.podTopY + 0.026 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('chrysalis_crown_collar', collarGeo, matSilk)));
    collarGeo.dispose();

    const calyxGeo = makeCurvedPatch(0.044 * S, 0.068 * S, 0.007 * S, 0.012 * S, 0.016 * S, { segX: 5, segY: 6, oval: 0.9 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const petal = makeMesh(`chrysalis_calyx_petal_${i + 1}`, calyxGeo, matSilk);
        petal.position.set(Math.cos(ang) * L.rNeck * 1.05, L.podTopY + 0.004 * S, Math.sin(ang) * L.rNeck * 1.05);
        petal.rotation.order = 'YXZ';
        petal.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
        petal.rotation.x = 1.92;
        animGroup.add(petal);
    }
    calyxGeo.dispose();

    const stemPts = [
        [0, L.podTopY + 0.014 * S, 0],
        [0.010 * S, L.podTopY + L.stemH * 0.45, -0.006 * S],
        [0.024 * S, L.podTopY + L.stemH * 0.85, 0.008 * S],
        [0.014 * S, L.podTopY + L.stemH * 1.08, 0.016 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.015 * S, 0.011 * S, 0.008 * S, 0.005 * S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('chrysalis_silk_stem', stemGeo, matSilk)));
    stemGeo.dispose();

    // 6. Optional Silk Veil, Dewdrops & Hanging Moth-Crest Charm (Structure Knob)
    if (hasSilkVeil) {
        const ribbonGeo = wrapRibbonOnSurface(
            (y) => evalOuterR(y) + 0.007 * S,
            L.podBotY + L.podH * 0.14,
            L.podTopY - 0.012 * S,
            { turns: 1.65, samples: 40, thickness: 0.006 * S, width: 0.018 * S, embed: 0, startDeg: 25, profile: 'strap' }
        );
        animGroup.add(markNamedPart(makeMesh('chrysalis_silk_ribbon', ribbonGeo, matSilk)));
        ribbonGeo.dispose();

        const ribbonGeo2 = wrapRibbonOnSurface(
            (y) => evalOuterR(y) + 0.008 * S,
            L.podBotY + L.podH * 0.22,
            L.podTopY - 0.020 * S,
            { turns: -1.15, samples: 32, thickness: 0.005 * S, width: 0.012 * S, embed: 0, startDeg: 205, profile: 'strap' }
        );
        animGroup.add(makeMesh('chrysalis_silk_thread', ribbonGeo2, matRib));
        ribbonGeo2.dispose();

        // Hanging Moth-Crest Charm strictly outside maxOuterR along +Z (staggered between calyx petals)
        const charmY = L.podBotY + L.podH * 0.62;
        const charmZ = L.rBelly + 0.022 * S;
        const cordPts = [
            [0, L.podTopY + 0.006 * S, L.rNeck * 1.15],
            [0, L.podTopY - 0.036 * S, L.rBelly * 0.88 + 0.016 * S],
            [0, charmY + L.rCharm * 0.95, charmZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.004 * S, 10, 6);
        animGroup.add(makeMesh('chrysalis_charm_cord', cordGeo, matBrass));
        cordGeo.dispose();

        const discPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            discPts.push([Math.cos(a) * L.rCharm, Math.sin(a) * L.rCharm]);
        }
        const charmDiscGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(discPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }));
        const charmDisc = markNamedPart(makeMesh('chrysalis_charm_disc', charmDiscGeo, matBrass));
        charmDisc.position.set(0, charmY, charmZ);
        animGroup.add(charmDisc);
        charmDiscGeo.dispose();

        mountSurfaceDecal('chrysalis_charm_sigil', charmDisc, matCharmDecal, [L.rCharm * 1.72, L.rCharm * 1.72], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        // 3 Glossy Morning Dewdrops seated cleanly on outer ribs & leaves
        const dewGeo = makeLatheProfile([
            [0, 0], [L.rDew, L.rDew * 0.45], [L.rDew * 0.72, L.rDew * 1.15], [0, L.rDew * 1.68]
        ], 10);
        const dewCoords = [
            [Math.cos(0.95) * (evalOuterR(L.podBotY + L.podH * 0.44) + 0.009 * S), L.podBotY + L.podH * 0.44, Math.sin(0.95) * (evalOuterR(L.podBotY + L.podH * 0.44) + 0.009 * S), 1.0],
            [Math.cos(3.85) * (evalOuterR(L.podBotY + L.podH * 0.64) + 0.009 * S), L.podBotY + L.podH * 0.64, Math.sin(3.85) * (evalOuterR(L.podBotY + L.podH * 0.64) + 0.009 * S), 0.88],
            [Math.cos(0.28) * L.rBase * 1.08, L.baseH * 1.06, Math.sin(0.28) * L.rBase * 1.08, 1.12]
        ];
        for (let i = 0; i < dewCoords.length; i++) {
            const [dx, dy, dz, ds] = dewCoords[i];
            const dew = makeMesh(`chrysalis_dewdrop_${i + 1}`, dewGeo, matDew);
            dew.position.set(dx, dy, dz);
            dew.scale.setScalar(ds);
            animGroup.add(dew);
        }
        dewGeo.dispose();
    }

    // 7. Optional Orbiting Spore Halo Ring (Structure Knob + Idle Spin)
    if (hasSporeHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        });
        markNamedPart(ring1Pivot);

        const ringOffset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.24, 0, -0.18] });
        const haloPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.0038 * S, 28, 6, { closed: true });
        const haloMesh = markNamedPart(makeMesh('chrysalis_spore_ring', haloGeo, matBrass, false));
        haloMesh.userData.allowFloat = true;
        ringOffset.add(haloMesh);
        haloGeo.dispose();

        const moteGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.15) * Math.PI;
            const mote = makeMesh(`chrysalis_spore_mote_${i + 1}`, moteGeo, matCore, false);
            mote.position.set(Math.cos(a) * L.rHalo, (i % 2 === 0 ? 1 : -1) * 0.014 * S, Math.sin(a) * L.rHalo);
            mote.scale.setScalar(0.85 + (i % 2) * 0.28);
            mote.userData.allowFloat = true;
            ringOffset.add(mote);
        }
        moteGeo.dispose();
    }

    // 8. Standard Pickup Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, {
        name: 'col_chrysalis_main',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'pickup'
    });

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