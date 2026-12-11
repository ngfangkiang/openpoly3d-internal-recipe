// Asset: chitinous_carapace_shell | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted monster-drop chitinous carapace shell with articulated tergite plates, bioluminescent seams, and hunter strap.

export const meta = {
    id: 'chitinous_carapace_shell',
    name: 'Chitinous Carapace Shell',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material', 'monster_drop'],
    sceneTags: ['carapace', 'chitin', 'shell', 'monster_drop', 'crafting', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        species: { type: 'select', group: 'style', default: 'obsidian_beetle', options: ['obsidian_beetle', 'emerald_scarab', 'crimson_mantis', 'amber_leviathan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plateSegments: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasDorsalSpines: { type: 'boolean', group: 'structure', default: true },
        shellArch: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Beetle Carapace', values: { species: 'obsidian_beetle', accentColor: '', plateSegments: 4, hasDorsalSpines: true, shellArch: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Nymph Husk', values: { species: 'emerald_scarab', accentColor: '', plateSegments: 3, hasDorsalSpines: false, shellArch: 0.85, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Elder Leviathan Shell', values: { species: 'amber_leviathan', accentColor: '', plateSegments: 5, hasDorsalSpines: true, shellArch: 1.20, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Bioluminescent Night Carapace', values: { species: 'obsidian_beetle', accentColor: '#00E5FF', plateSegments: 4, hasDorsalSpines: true, shellArch: 1.05, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Smooth Crimson Plate', values: { species: 'crimson_mantis', accentColor: '#FF9E2C', plateSegments: 5, hasDorsalSpines: false, shellArch: 0.92, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_elixir_flask', 'venomous_fang_trophy', 'alchemist_specimen_crate', 'chitin_buckler_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeLoftSurface, makeTaperedTube, makeLatheProfile,
        makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, inferPropVfxRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const species = pick(options.species, ['obsidian_beetle', 'emerald_scarab', 'crimson_mantis', 'amber_leviathan'], 'obsidian_beetle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plateSegments = clampInt(options.plateSegments, 3, 5, 4);
    const hasDorsalSpines = options.hasDorsalSpines !== undefined ? Boolean(options.hasDorsalSpines) : true;
    const shellArch = clamp(options.shellArch, 0.8, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ species, accentColor, plateSegments, hasDorsalSpines, shellArch, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: plateSegments >= 5 ? 'legendary' : 'epic', hostRoleTrack: 'orc_monster'
    });

    const PALETTES = {
        obsidian_beetle: { primary: '#2D3448', trim: '#1C202E', bone: '#D6C8B2', hide: '#5C433A', leather: '#5A3A22', brass: '#D4A24C', glow: '#00E5FF' },
        emerald_scarab: { primary: '#1F634C', trim: '#143D30', bone: '#DDD3BC', hide: '#564738', leather: '#6E4726', brass: '#E2B659', glow: '#6BFF9E' },
        crimson_mantis: { primary: '#8A2434', trim: '#4D141E', bone: '#E2D0BC', hide: '#5B3434', leather: '#4B2E1B', brass: '#D9A44E', glow: '#FF9E2C' },
        amber_leviathan: { primary: '#8E5322', trim: '#532F14', bone: '#E5D5B8', hide: '#60432D', leather: '#4A2F1C', brass: '#E8BC5A', glow: '#FF6B35' }
    };
    const pal = PALETTES[species] || PALETTES.obsidian_beetle;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfL = 0.255 * S;
    const halfW = 0.195 * S;
    const domeH = 0.175 * S * shellArch;
    const L = strictLayout({
        S, halfL, halfW, domeH,
        rimH: 0.026 * S,
        plateThick: 0.018 * S,
        plateSegments,
        hasDorsalSpines,
        shellArch,
        rCore: 0.026 * S,
        rSeal: 0.024 * S
    });

    const matChitin = makeMat('mat_chitin_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.22, metalness: 0.28, hdrMetalness: 0.54,
        clearcoat: 0.62, clearcoatRoughness: 0.16, microKind: 'scales', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_chitin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.36,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matBone = makeMat('mat_plastron_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.86, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matHide = makeMat('mat_inner_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.88, metalness: 0.0, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_hunter_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_clasp', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_specimen_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#8F2932';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF2D6';
        ctx.beginPath();
        ctx.ellipse(cx, cy + h * 0.03, w * 0.16, h * 0.20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.17, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF2D6';
        ctx.lineWidth = w * 0.03;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * w * 0.04, cy - h * 0.24);
            ctx.quadraticCurveTo(cx + sgn * w * 0.16, cy - h * 0.34, cx + sgn * w * 0.22, cy - h * 0.24);
            ctx.stroke();
        }
        ctx.fillStyle = '#E6B84C';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLASS-A', cx, cy + h * 0.32, w * 0.56);
    }, { size: 256, roughness: 0.52, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.species] || PALETTES.obsidian_beetle;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chitin_primary) matByName.mat_chitin_primary.color.set(p.primary);
        if (matByName.mat_chitin_trim) matByName.mat_chitin_trim.color.set(p.trim);
        if (matByName.mat_plastron_bone) matByName.mat_plastron_bone.color.set(p.bone);
        if (matByName.mat_inner_hide) matByName.mat_inner_hide.color.set(p.hide);
        if (matByName.mat_hunter_leather) matByName.mat_hunter_leather.color.set(p.leather);
        if (matByName.mat_brass_clasp) matByName.mat_brass_clasp.color.set(p.brass);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.28);
            setNightEmissive(matByName.mat_bio_glow, g, 1.45);
        }
    });

    // Parametric carapace envelope: u in [0 (posterior -Z) .. 1 (anterior +Z)]
    const evalCarapaceWidth = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const oval = Math.sin(Math.pow(t, 0.78) * Math.PI);
        return L.halfW * (0.28 + 0.72 * oval);
    };
    const evalCarapaceTopY = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const arch = Math.sin(Math.pow(t, 0.82) * Math.PI);
        return L.rimH + L.domeH * (0.14 + 0.86 * arch);
    };
    const evalCarapaceZ = (u) => -L.halfL + u * (L.halfL * 2);

    // 1. Grounded Ventral Plastron Rim (flat bottom at y = 0)
    const rimPts = [];
    const rimSegs = 28;
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const u = 0.5 + 0.5 * Math.cos(a);
        const w = evalCarapaceWidth(u) * 0.96;
        const x = Math.sin(a) * w;
        const z = Math.cos(a) * L.halfL * 0.96;
        rimPts.push([x, L.rimH * 0.48, z]);
    }
    const rimGeo = makeTaperedTube(rimPts, L.rimH * 0.56, 32, 10, { profile: 'd_trim', closed: true, normalHint: [0, 1, 0], aspect: 0.85 });
    animGroup.add(markNamedPart(makeMesh('carapace_ventral_rim', rimGeo, matBone)));
    rimGeo.dispose();

    // 2. Inner Organic Membrane Bed (grounded inside ventral rim)
    const hideGeo = makeSmoothBlob(1.0, {
        wSeg: 18, hSeg: 12, amp: 0.04, freq: 2.6,
        scaleX: L.halfW * 0.88, scaleY: L.domeH * 0.42, scaleZ: L.halfL * 0.88, seed: 19
    });
    const hideMesh = markNamedPart(makeMesh('carapace_inner_membrane', hideGeo, matHide));
    hideMesh.position.set(0, L.rimH + L.domeH * 0.24, 0);
    animGroup.add(hideMesh);
    hideGeo.dispose();

    // Helper: arched crescent tergite cross-section for makeLoftSurface (normalHint: [1,0,0], binormalHint: [0,1,0])
    const makeTergiteProfile = (wHalf, hArch, thick, keelLift) => {
        const pts = [];
        const steps = 10;
        for (let i = 0; i <= steps; i++) {
            const s = -1 + (2 * i) / steps;
            const c = Math.cos(s * Math.PI * 0.5);
            const keel = Math.exp(-s * s * 10) * keelLift;
            pts.push([s * wHalf, c * hArch + keel]);
        }
        for (let i = steps; i >= 0; i--) {
            const s = -1 + (2 * i) / steps;
            const c = Math.cos(s * Math.PI * 0.5);
            pts.push([s * (wHalf * 0.93), Math.max(0, c * (hArch - thick) - thick * 0.15)]);
        }
        return pts;
    };

    // 3. Anterior Pronotum Head-Shield Dome (+Z front)
    const proU0 = 0.66, proU1 = 0.99;
    const proPath = [
        [0, L.rimH * 0.85, evalCarapaceZ(proU0)],
        [0, L.rimH * 0.85, evalCarapaceZ((proU0 + proU1) * 0.5)],
        [0, L.rimH * 0.65, evalCarapaceZ(proU1)]
    ];
    const proStations = [
        { t: 0.0, profile: makeTergiteProfile(evalCarapaceWidth(proU0) * 1.03, evalCarapaceTopY(proU0) - L.rimH * 0.55, L.plateThick, 0.016 * S), scale: 1 },
        { t: 0.55, profile: makeTergiteProfile(evalCarapaceWidth(0.84) * 1.04, evalCarapaceTopY(0.84) - L.rimH * 0.50, L.plateThick, 0.020 * S), scale: 1 },
        { t: 1.0, profile: makeTergiteProfile(evalCarapaceWidth(proU1) * 0.96, evalCarapaceTopY(proU1) * 0.42, L.plateThick * 0.8, 0.008 * S), scale: 1 }
    ];
    const proGeo = bakeConvexEdgeHighlight(makeLoftSurface(proPath, proStations, { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }));
    animGroup.add(markNamedPart(makeMesh('carapace_pronotum_shield', proGeo, matChitin)));
    proGeo.dispose();

    // 4. Articulated Overlapping Dorsal Tergite Plates (plateSegments: 3..5)
    const segUStart = 0.16;
    const segUEnd = 0.70;
    const segSpan = (segUEnd - segUStart) / plateSegments;

    for (let i = 0; i < plateSegments; i++) {
        const uRear = segUStart + i * segSpan;
        const uFront = uRear + segSpan * 1.14;
        const uMid = (uRear + uFront) * 0.5;
        const stepLift = (i % 2 === 0 ? 0.005 : 0.011) * S;

        const wRear = evalCarapaceWidth(uRear) * 1.02;
        const wMid = evalCarapaceWidth(uMid) * 1.05;
        const wFront = evalCarapaceWidth(uFront) * 0.98;

        const hRear = evalCarapaceTopY(uRear) - L.rimH * 0.65 + stepLift;
        const hMid = evalCarapaceTopY(uMid) - L.rimH * 0.58 + stepLift + 0.006 * S;
        const hFront = evalCarapaceTopY(uFront) - L.rimH * 0.68 + stepLift * 0.6;

        const pPath = [
            [0, L.rimH * 0.78, evalCarapaceZ(uRear)],
            [0, L.rimH * 0.80, evalCarapaceZ(uMid)],
            [0, L.rimH * 0.78, evalCarapaceZ(uFront)]
        ];
        const pStations = [
            { t: 0.0, profile: makeTergiteProfile(wRear, hRear, L.plateThick, 0.014 * S), scale: 1 },
            { t: 0.5, profile: makeTergiteProfile(wMid, hMid, L.plateThick, 0.018 * S), scale: 1 },
            { t: 1.0, profile: makeTergiteProfile(wFront, hFront, L.plateThick * 0.9, 0.012 * S), scale: 1 }
        ];
        const pGeo = bakeConvexEdgeHighlight(makeLoftSurface(pPath, pStations, { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }));
        animGroup.add(markNamedPart(makeMesh(`carapace_tergite_plate_${i + 1}`, pGeo, matChitin)));
        pGeo.dispose();

        // Bioluminescent Inter-Segment Seam Vein nestled in plate valley
        const seamU = uFront - segSpan * 0.08;
        const seamW = evalCarapaceWidth(seamU) * 0.96;
        const seamH = evalCarapaceTopY(seamU) - L.rimH * 0.48 + stepLift * 0.5;
        const seamZ = evalCarapaceZ(seamU);
        const seamPts = [];
        for (let k = 0; k <= 10; k++) {
            const s = -0.92 + (1.84 * k) / 10;
            const c = Math.cos(s * Math.PI * 0.5);
            seamPts.push([s * seamW, L.rimH * 0.76 + c * seamH + 0.005 * S, seamZ + (1 - Math.abs(s)) * 0.008 * S]);
        }
        const seamGeo = makeTaperedTube(seamPts, 0.0052 * S, 14, 6, { profile: 'round' });
        animGroup.add(makeMesh(`carapace_seam_vein_${i + 1}`, seamGeo, matGlow, false));
        seamGeo.dispose();
    }

    // 5. Posterior Pygidium Tail-Plate (-Z back_34 polish)
    const pygU0 = 0.01, pygU1 = 0.20;
    const pygPath = [
        [0, L.rimH * 0.62, evalCarapaceZ(pygU0)],
        [0, L.rimH * 0.76, evalCarapaceZ(0.10)],
        [0, L.rimH * 0.80, evalCarapaceZ(pygU1)]
    ];
    const pygStations = [
        { t: 0.0, profile: makeTergiteProfile(evalCarapaceWidth(pygU0) * 0.92, evalCarapaceTopY(pygU0) * 0.44, L.plateThick * 0.8, 0.008 * S), scale: 1 },
        { t: 0.5, profile: makeTergiteProfile(evalCarapaceWidth(0.10) * 1.04, evalCarapaceTopY(0.10) - L.rimH * 0.58, L.plateThick, 0.015 * S), scale: 1 },
        { t: 1.0, profile: makeTergiteProfile(evalCarapaceWidth(pygU1) * 0.99, evalCarapaceTopY(pygU1) - L.rimH * 0.64, L.plateThick, 0.012 * S), scale: 1 }
    ];
    const pygGeo = bakeConvexEdgeHighlight(makeLoftSurface(pygPath, pygStations, { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }));
    animGroup.add(markNamedPart(makeMesh('carapace_pygidium_plate', pygGeo, matChitin)));
    pygGeo.dispose();

    // 6. Central Dorsal Carina / Keel Ridge (secondary trim contrast)
    const keelPts = [];
    for (let k = 0; k <= 12; k++) {
        const u = 0.08 + (0.82 * k) / 12;
        keelPts.push([0, evalCarapaceTopY(u) + 0.022 * S, evalCarapaceZ(u)]);
    }
    const keelGeo = bakeConvexEdgeHighlight(makeTaperedTube(keelPts, [0.008 * S, 0.016 * S, 0.019 * S, 0.015 * S, 0.009 * S], 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.25 }));
    animGroup.add(markNamedPart(makeMesh('carapace_dorsal_keel', keelGeo, matTrim)));
    keelGeo.dispose();

    // 7. Lateral Marginal Epipleura Flanges (Left +X / Right -X)
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const flPts = [];
        for (let k = 0; k <= 10; k++) {
            const u = 0.07 + (0.86 * k) / 10;
            flPts.push([sgn * (evalCarapaceWidth(u) * 1.02), L.rimH * 0.95 + Math.sin(u * Math.PI) * 0.012 * S, evalCarapaceZ(u)]);
        }
        const flGeo = makeTaperedTube(flPts, [0.009 * S, 0.015 * S, 0.016 * S, 0.011 * S], 14, 7, { profile: 'd_trim', normalHint: [sgn, 0.35, 0], aspect: 1.1 });
        animGroup.add(makeMesh(`carapace_marginal_flange_${side}`, flGeo, matTrim));
        flGeo.dispose();
    }

    // 8. Bioluminescent Marrow Core Gem & Protective Chitin Crown (core_pivot)
    const coreU = 0.79;
    const coreY = evalCarapaceTopY(coreU) + 0.024 * S;
    const coreZ = evalCarapaceZ(coreU);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, coreZ], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const coreGem = markNamedPart(makeMesh('carapace_essence_core', coreGemGeo, matGlow, false));
    coreGem.scale.set(1.0, 0.72, 1.22);
    corePivot.add(coreGem);
    coreGemGeo.dispose();

    const coreSocketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.014 * S], [L.rCore * 1.38, -0.014 * S], [L.rCore * 1.46, 0.002 * S],
        [L.rCore * 1.10, 0.008 * S], [0, -0.004 * S]
    ], 12));
    const coreSocket = makeMesh('carapace_core_socket', coreSocketGeo, matTrim);
    coreSocket.position.set(0, coreY - 0.006 * S, coreZ);
    animGroup.add(coreSocket);
    coreSocketGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a), s = Math.sin(a);
        const clawPts = [
            [c * L.rCore * 1.35, coreY - 0.010 * S, coreZ + s * L.rCore * 1.35],
            [c * L.rCore * 1.18, coreY + 0.010 * S, coreZ + s * L.rCore * 1.18],
            [c * L.rCore * 0.82, coreY + 0.018 * S, coreZ + s * L.rCore * 0.82]
        ];
        const clawGeo = makeTaperedTube(clawPts, [0.0065 * S, 0.005 * S, 0.0025 * S], 6, 6);
        animGroup.add(makeMesh(`carapace_core_claw_${i + 1}`, clawGeo, matBrass));
        clawGeo.dispose();
    }

    // 9. Macro Asymmetric Focal Accent: Hunter's Leather Bundling Strap, Brass Buckle & Wax Specimen Seal
    const strapU = 0.42;
    const strapZ = evalCarapaceZ(strapU);
    const strapW = evalCarapaceWidth(strapU) * 1.07;
    const strapH = evalCarapaceTopY(strapU) + 0.022 * S;
    const strapPts = [];
    for (let k = 0; k <= 14; k++) {
        const s = -1 + (2 * k) / 14;
        const c = Math.cos(s * Math.PI * 0.5);
        const skewZ = s * 0.032 * S;
        strapPts.push([s * strapW, L.rimH * 0.70 + c * (strapH - L.rimH * 0.52), strapZ + skewZ]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 18, 6, { profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0] });
    animGroup.add(markNamedPart(makeMesh('carapace_hunter_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.046 * S, 0.005 * S, 2, 2.4));
    const buckleMesh = markNamedPart(makeMesh('carapace_strap_buckle', buckleGeo, matBrass));
    buckleMesh.position.set(-strapW * 0.94, L.rimH + 0.046 * S, strapZ - 0.028 * S);
    buckleMesh.rotation.set(0.08, -0.18, 0.42);
    animGroup.add(buckleMesh);
    buckleGeo.dispose();

    const pinGeo = makeRoundedBox(0.010 * S, 0.010 * S, 0.038 * S, 0.003 * S, 1, 2.2);
    const pinMesh = makeMesh('carapace_buckle_pin', pinGeo, matBrass);
    pinMesh.position.set(-strapW * 0.97, L.rimH + 0.048 * S, strapZ - 0.028 * S);
    pinMesh.rotation.copy(buckleMesh.rotation);
    animGroup.add(pinMesh);
    pinGeo.dispose();

    // Circular Guild Wax-Seal Medallion mounted on the left strap flank (+X) with circular canvas decal
    const sealBaseGeo = makeLatheProfile([
        [0, 0], [L.rSeal * 1.08, 0], [L.rSeal * 1.12, 0.007 * S],
        [L.rSeal * 0.98, 0.011 * S], [0, 0.011 * S]
    ], 16);
    const sealMesh = markNamedPart(makeMesh('carapace_specimen_seal', sealBaseGeo, matBrass));
    sealMesh.position.set(strapW * 0.86, L.rimH + 0.068 * S, strapZ + 0.028 * S);
    sealMesh.rotation.set(0.14, 0.16, -0.82);
    animGroup.add(sealMesh);
    sealBaseGeo.dispose();

    mountSurfaceDecal('carapace_specimen_decal', sealMesh, matSealDecal, [L.rSeal * 1.76, L.rSeal * 1.76], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 10. Structural Knob: Dorsal Horn Spines & Lateral Defensive Barbs
    if (hasDorsalSpines) {
        for (let i = 0; i < plateSegments; i++) {
            const u = segUStart + (i + 0.45) * segSpan;
            const yBase = evalCarapaceTopY(u) + 0.012 * S;
            const zBase = evalCarapaceZ(u);
            const hSpine = (0.048 + 0.014 * Math.sin((i / Math.max(1, plateSegments - 1)) * Math.PI)) * S * shellArch;
            const tiltX = (rand() - 0.5) * 0.06;
            const spinePts = [
                [0, yBase - 0.012 * S, zBase],
                [tiltX * 0.08, yBase + hSpine * 0.55, zBase - hSpine * 0.22],
                [tiltX * 0.16, yBase + hSpine, zBase - hSpine * 0.58]
            ];
            const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [0.013 * S, 0.0085 * S, 0.0032 * S], 8, 7));
            animGroup.add(makeMesh(`carapace_dorsal_spine_${i + 1}`, spineGeo, matTrim));
            spineGeo.dispose();

            const collarGeo = makeLatheProfile([
                [0, -0.006 * S], [0.016 * S, -0.006 * S], [0.014 * S, 0.005 * S], [0, 0.005 * S]
            ], 10);
            const collar = makeMesh(`carapace_spine_collar_${i + 1}`, collarGeo, matBone);
            collar.position.set(0, yBase + 0.002 * S, zBase);
            animGroup.add(collar);
            collarGeo.dispose();
        }

        const barbUs = [0.30, 0.54, 0.76];
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            for (let b = 0; b < barbUs.length; b++) {
                const u = barbUs[b];
                const bx = sgn * (evalCarapaceWidth(u) * 0.98);
                const by = L.rimH + 0.016 * S;
                const bz = evalCarapaceZ(u);
                const bLen = (0.036 + b * 0.005) * S;
                const bTilt = (rand() - 0.5) * 0.08;
                const barbPts = [
                    [bx - sgn * 0.014 * S, by, bz],
                    [bx + sgn * bLen * 0.58, by + 0.008 * S + bTilt * 0.04, bz - bLen * 0.35],
                    [bx + sgn * bLen, by + 0.004 * S + bTilt * 0.08, bz - bLen * 0.78]
                ];
                const barbGeo = makeTaperedTube(barbPts, [0.009 * S, 0.0055 * S, 0.0022 * S], 6, 6);
                animGroup.add(makeMesh(`carapace_flank_barb_${side}_${b + 1}`, barbGeo, matBone));
                barbGeo.dispose();
            }
        }
    }

    // 11. Tertiary Chitin Shoulder Nodules (chunky 1.5x organic studs)
    const nodGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const nodPairs = [
        [0.86, 0.58], [0.74, 0.72], [0.14, 0.52]
    ];
    for (let n = 0; n < nodPairs.length; n++) {
        const [u, wFrac] = nodPairs[n];
        const nx = evalCarapaceWidth(u) * wFrac;
        const ny = L.rimH * 0.85 + Math.cos(wFrac * Math.PI * 0.5) * (evalCarapaceTopY(u) - L.rimH * 0.65) + 0.006 * S;
        const nz = evalCarapaceZ(u);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const nod = makeMesh(`carapace_nodule_${side}_${n + 1}`, nodGeo, matTrim);
            nod.position.set(sgn * nx, ny, nz);
            nod.scale.set(1.0, 0.65, 1.15);
            animGroup.add(nod);
        }
    }
    nodGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.domeH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_carapace_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}