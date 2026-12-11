// Asset: golden_buckler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi golden parrying buckler with sculpted umbo boss, sunburst ribs, heraldic seal, and full rear grip/strap harness.

export const meta = {
    id: 'golden_buckler',
    name: 'Golden Buckler',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'parry_buckler', 'energy_core'],
    sceneTags: ['shield', 'buckler', 'golden', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucklerRadius: { type: 'number', group: 'proportion', default: 0.25, min: 0.19, max: 0.31, step: 0.02 },
        bossProjection: { type: 'number', group: 'proportion', default: 0.085, min: 0.055, max: 0.125, step: 0.01 },
        hasRimFlanges: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Buckler', values: { rarity: 'legendary', accentColor: '', bucklerRadius: 0.25, bossProjection: 0.085, hasRimFlanges: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Duelist Steel Buckler', values: { rarity: 'rare', accentColor: '', bucklerRadius: 0.19, bossProjection: 0.055, hasRimFlanges: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Sovereign Aegis Targe', values: { rarity: 'legendary', accentColor: '', bucklerRadius: 0.31, bossProjection: 0.125, hasRimFlanges: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Ward Buckler', values: { rarity: 'epic', accentColor: '#00E5FF', bucklerRadius: 0.26, bossProjection: 0.095, hasRimFlanges: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Spike Targe', values: { rarity: 'epic', accentColor: '#FF9E2C', bucklerRadius: 0.23, bossProjection: 0.115, hasRimFlanges: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'golden_vinyl_paladin', 'golden_aegis_wings', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucklerRadius = clamp(options.bucklerRadius, 0.19, 0.31, 0.25);
    const bossProjection = clamp(options.bossProjection, 0.055, 0.125, 0.085);
    const hasRimFlanges = options.hasRimFlanges !== undefined ? Boolean(options.hasRimFlanges) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bucklerRadius, bossProjection, hasRimFlanges, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C8A660', brightGold: '#DCE4EC', enamel: '#2F6FD6', core: '#3A414A', leather: '#5A3A22', pad: '#48342A', glow: '#2F81F7' },
        epic: { gold: '#D4A24C', brightGold: '#B8A0DC', enamel: '#4E3978', core: '#2C313A', leather: '#47303C', pad: '#362634', glow: '#A371F7' },
        legendary: { gold: '#D4A24C', brightGold: '#F0CF7A', enamel: '#B83344', core: '#3A414A', leather: '#5A3A22', pad: '#4B2E22', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBuckler: bucklerRadius * S,
        bossProj: bossProjection * S,
        backZ: 0.044 * S,
        dishFrontZ: 0.072 * S,
        rRimTube: 0.022 * S,
        rBossBase: bucklerRadius * 0.36 * S,
        rBossDome: bucklerRadius * 0.27 * S,
        gripLen: 0.148 * S,
        rGrip: 0.019 * S,
        rRivet: 0.011 * S,
        rGem: 0.032 * S,
        hasRimFlanges
    });

    const matGold = makeMat('mat_bkl_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matBrightGold = makeMat('mat_bkl_bright_gold', 'metal_hardware', {
        color: pal.brightGold, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
    });
    const matEnamel = makeMat('mat_bkl_enamel', 'primary_surface', {
        color: pal.enamel, roughness: 0.44, metalness: 0.08, hdrClearcoat: 0.35
    });
    const matCore = makeMat('mat_bkl_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_bkl_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matPad = makeMat('mat_bkl_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_bkl_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bkl_gold) matByName.mat_bkl_gold.color.set(p.gold);
        if (matByName.mat_bkl_bright_gold) matByName.mat_bkl_bright_gold.color.set(p.brightGold);
        if (matByName.mat_bkl_enamel) matByName.mat_bkl_enamel.color.set(p.enamel);
        if (matByName.mat_bkl_core) matByName.mat_bkl_core.color.set(p.core);
        if (matByName.mat_bkl_leather) matByName.mat_bkl_leather.color.set(p.leather);
        if (matByName.mat_bkl_pad) matByName.mat_bkl_pad.color.set(p.pad);
        if (matByName.mat_bkl_gem) {
            matByName.mat_bkl_gem.color.set(g);
            setDayEmissive(matByName.mat_bkl_gem, g, 0.38);
            setNightEmissive(matByName.mat_bkl_gem, g, 1.5);
        }
    });

    // 1. Structural Dark-Iron Rear Backing Shell (Lathe +Y -> +Z via rotation.x = +PI/2)
    const backShellGeo = makeLatheProfile([
        [0, L.backZ],
        [L.rBuckler * 0.42, L.backZ + 0.002 * S],
        [L.rBuckler * 0.88, L.backZ - 0.010 * S],
        [L.rBuckler * 0.96, L.backZ - 0.006 * S],
        [L.rBuckler * 0.96, L.backZ + 0.012 * S],
        [L.rBuckler * 0.48, L.backZ + 0.022 * S],
        [0, L.backZ + 0.024 * S]
    ], 28, null, 38);
    const backShell = markNamedPart(makeMesh('buckler_back_plate', backShellGeo, matCore));
    backShell.rotation.x = Math.PI * 0.5;
    animGroup.add(backShell);
    backShellGeo.dispose();

    // 2. Sculpted Front Heraldic Dish (Stepped proud of back plate)
    const frontDishGeo = makeLatheProfile([
        [0, L.backZ + 0.014 * S],
        [L.rBuckler * 0.92, L.backZ + 0.006 * S],
        [L.rBuckler * 0.94, L.dishFrontZ - 0.014 * S],
        [L.rBuckler * 0.84, L.dishFrontZ - 0.004 * S],
        [L.rBuckler * 0.46, L.dishFrontZ + 0.006 * S],
        [0, L.dishFrontZ + 0.010 * S]
    ], 32, null, 36);
    const frontDish = markNamedPart(makeMesh('buckler_front_dish', frontDishGeo, matEnamel));
    frontDish.rotation.x = Math.PI * 0.5;
    animGroup.add(frontDish);
    frontDishGeo.dispose();

    // 3. Chunky Rolled Golden Outer Rim & Inner Bezel Ring
    const outerRimGeo = new THREE.TorusGeometry(L.rBuckler * 0.95, L.rRimTube, 12, 32);
    const outerRim = markNamedPart(makeMesh('buckler_outer_rim', outerRimGeo, matGold));
    outerRim.position.set(0, 0, L.backZ + 0.014 * S);
    outerRim.scale.set(1, 1, 1.18);
    animGroup.add(outerRim);
    outerRimGeo.dispose();

    const innerBezelGeo = new THREE.TorusGeometry(L.rBuckler * 0.84, L.rRimTube * 0.48, 10, 28);
    const innerBezel = markNamedPart(makeMesh('buckler_inner_bezel', innerBezelGeo, matBrightGold));
    innerBezel.position.set(0, 0, L.dishFrontZ - 0.003 * S);
    animGroup.add(innerBezel);
    innerBezelGeo.dispose();

    const innerDarkRingGeo = new THREE.TorusGeometry(L.rBuckler * 0.44, L.rRimTube * 0.34, 8, 24);
    const innerDarkRing = markNamedPart(makeMesh('buckler_boss_ring', innerDarkRingGeo, matCore));
    innerDarkRing.position.set(0, 0, L.dishFrontZ + 0.006 * S);
    animGroup.add(innerDarkRing);
    innerDarkRingGeo.dispose();

    // 4. Oversized Domed Rim Rivets (8x) + Cardinal Rim Clasps (4x) + Optional Parry Flanges (4x)
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 10, 8);
    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4 + Math.PI / 8;
        const rOrbit = L.rBuckler * 0.94;
        const riv = makeMesh(`buckler_rim_rivet_${i}`, rivetGeo, matBrightGold);
        riv.position.set(Math.cos(ang) * rOrbit, Math.sin(ang) * rOrbit, L.backZ + 0.032 * S);
        riv.scale.set(1, 1, 0.72);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.058 * S, 0.010 * S, 2, 2.4), 0.14);
    for (let i = 0; i < 4; i++) {
        const ang = i * (Math.PI * 0.5);
        const clasp = markNamedPart(makeMesh(`buckler_rim_clasp_${i}`, claspGeo, matBrightGold));
        clasp.position.set(Math.cos(ang) * L.rBuckler * 0.95, Math.sin(ang) * L.rBuckler * 0.95, L.backZ + 0.016 * S);
        clasp.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    if (L.hasRimFlanges) {
        const flangeW = 0.036 * S;
        const flangeH = 0.064 * S;
        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-flangeW, 0],
            [flangeW, 0],
            [flangeW * 0.62, flangeH * 0.68],
            [0, flangeH],
            [-flangeW * 0.62, flangeH * 0.68]
        ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.16);

        for (let i = 0; i < 4; i++) {
            const ang = i * (Math.PI * 0.5);
            const flange = markNamedPart(makeMesh(`buckler_parry_flange_${i}`, flangeGeo, matGold));
            flange.position.set(Math.cos(ang) * (L.rBuckler * 0.96), Math.sin(ang) * (L.rBuckler * 0.96), L.backZ + 0.018 * S);
            flange.rotation.z = ang - Math.PI * 0.5;
            animGroup.add(flange);
        }
        flangeGeo.dispose();
    }

    // 5. Four Diagonal Sunburst Ribs (45, 135, 225, 315 deg — leaves 12 o'clock unobstructed for crest decal)
    const rayLen = L.rBuckler * 0.50;
    const rayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.015 * S, 0],
        [0.015 * S, 0],
        [0.022 * S, rayLen * 0.72],
        [0, rayLen],
        [-0.022 * S, rayLen * 0.72]
    ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.15);

    for (let i = 0; i < 4; i++) {
        const ang = i * (Math.PI * 0.5) + Math.PI * 0.25;
        const ray = makeMesh(`buckler_sunburst_ray_${i}`, rayGeo, matGold);
        const rStart = L.rBossBase * 0.85;
        ray.position.set(Math.cos(ang) * rStart, Math.sin(ang) * rStart, L.dishFrontZ + 0.003 * S);
        ray.rotation.z = ang - Math.PI * 0.5;
        animGroup.add(ray);
    }
    rayGeo.dispose();

    // 6. Octagonal Boss Base, Sculpted Umbo Dome & Bezel Crown
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rBossBase, Math.sin(a) * L.rBossBase]);
    }
    const bossBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.026 * S, 0.007 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const bossBase = markNamedPart(makeMesh('buckler_boss_base', bossBaseGeo, matGold));
    bossBase.position.set(0, 0, L.dishFrontZ + 0.012 * S);
    animGroup.add(bossBase);
    bossBaseGeo.dispose();

    const bossStartZ = L.dishFrontZ + 0.016 * S;
    const bossTipZ = bossStartZ + L.bossProj;
    const bossDomeGeo = makeLatheProfile([
        [0, bossStartZ],
        [L.rBossDome * 1.05, bossStartZ],
        [L.rBossDome * 1.02, bossStartZ + L.bossProj * 0.22],
        [L.rBossDome * 0.82, bossStartZ + L.bossProj * 0.58],
        [L.rBossDome * 0.52, bossStartZ + L.bossProj * 0.86],
        [L.rBossDome * 0.34, bossTipZ],
        [0, bossTipZ]
    ], 24, null, 34);
    const bossDome = markNamedPart(makeMesh('buckler_boss_dome', bossDomeGeo, matBrightGold));
    bossDome.rotation.x = Math.PI * 0.5;
    animGroup.add(bossDome);
    bossDomeGeo.dispose();

    const bossCrownGeo = new THREE.TorusGeometry(L.rGem * 1.08, 0.009 * S, 8, 20);
    const bossCrown = markNamedPart(makeMesh('buckler_boss_crown', bossCrownGeo, matCore));
    bossCrown.position.set(0, 0, bossTipZ - 0.004 * S);
    animGroup.add(bossCrown);
    bossCrownGeo.dispose();

    // 7. Localized Night-Safe Rune Pips on Boss Base (4x)
    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const ang = i * (Math.PI * 0.5);
        const pip = makeMesh(`buckler_boss_rune_${i}`, pipGeo, matGem, false);
        pip.position.set(Math.cos(ang) * (L.rBossBase * 0.86), Math.sin(ang) * (L.rBossBase * 0.86), L.dishFrontZ + 0.025 * S);
        pip.scale.set(1, 1, 0.55);
        animGroup.add(pip);
    }
    pipGeo.dispose();

    // 8. Central Energy Core under core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, bossTipZ + 0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const coreGem = makeMesh('buckler_core_gem', gemGeo, matGem, false);
    coreGem.scale.set(1, 1, 0.62);
    corePivot.add(coreGem);
    gemGeo.dispose();

    // 9. Unobstructed 512px Circular Heraldic Seal Decal on Upper Front Dish (12 o'clock)
    const crestMat = makeCanvasDecal('mat_bkl_heraldry', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brightGold;
        ctx2d.lineWidth = 18;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.18);
        ctx2d.lineTo(w * 0.68, cy);
        ctx2d.lineTo(cx, h * 0.82);
        ctx2d.lineTo(w * 0.32, cy);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.24 });

    const decalDiam = L.rBuckler * 0.28;
    mountSurfaceDecal('buckler_heraldry_seal', frontDish, crestMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S,
        offsetUV: [0, L.rBuckler * 0.60], conformToSurface: 'auto', parent: animGroup
    });

    // 10. Rear Ergonomic Vertical Grip at [0, 0, 0], Spiral Leather Wrap, Brackets, Cushions & Straps (BACK 3/4 Polish)
    const halfGrip = L.gripLen * 0.5;
    const gripCoreGeo = makeLatheProfile([
        [0, -halfGrip],
        [L.rGrip * 1.10, -halfGrip],
        [L.rGrip * 0.92, -halfGrip * 0.65],
        [L.rGrip * 1.12, 0],
        [L.rGrip * 0.92, halfGrip * 0.65],
        [L.rGrip * 1.10, halfGrip],
        [0, halfGrip]
    ], 16, null, 36);
    const gripCore = markNamedPart(makeMesh('buckler_grip_bar', gripCoreGeo, matLeather));
    animGroup.add(gripCore);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface((y) => {
        const u = Math.abs(y / Math.max(halfGrip, 1e-4));
        return L.rGrip * (1.12 - 0.18 * u);
    }, -halfGrip * 0.82, halfGrip * 0.82, {
        turns: 4.5, samples: 48, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.0015 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('buckler_grip_wrap', wrapGeo, matPad));
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    const endcapGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rGrip * 1.28, -0.010 * S],
        [L.rGrip * 1.28, 0.010 * S],
        [0, 0.014 * S]
    ], 14, null, 35);
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.014 * S, -0.012 * S],
        [L.backZ + 0.014 * S, -0.012 * S],
        [L.backZ + 0.014 * S, 0.036 * S],
        [L.backZ - 0.008 * S, 0.036 * S],
        [-0.014 * S, 0.012 * S]
    ], 0.026 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2 }), 0.12);

    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const cap = makeMesh(`grip_endcap_${tag}`, endcapGeo, matGold);
        cap.position.set(0, sy * (halfGrip + 0.004 * S), 0);
        animGroup.add(cap);

        const brk = markNamedPart(makeMesh(`grip_bracket_${tag}`, bracketGeo, matCore));
        brk.position.set(0, sy * (halfGrip + 0.002 * S), 0);
        if (sy < 0) brk.rotation.x = Math.PI;
        animGroup.add(brk);
    }
    endcapGeo.dispose();
    bracketGeo.dispose();

    const padGeo = makeRoundedBox(0.064 * S, L.rBuckler * 0.92, 0.024 * S, 0.009 * S, 2, 2.4);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.014 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const pad = markNamedPart(makeMesh(`buckler_back_cushion_${side}`, padGeo, matPad));
        pad.position.set(sx * (L.rBuckler * 0.42), 0, L.backZ - 0.005 * S);
        animGroup.add(pad);

        const strapPts = [
            [sx * (L.rBuckler * 0.30), L.rBuckler * 0.46, L.backZ + 0.008 * S],
            [sx * (L.rBuckler * 0.58), L.rBuckler * 0.24, L.backZ - 0.022 * S],
            [sx * (L.rBuckler * 0.64), 0, L.backZ - 0.028 * S],
            [sx * (L.rBuckler * 0.58), -L.rBuckler * 0.24, L.backZ - 0.022 * S],
            [sx * (L.rBuckler * 0.30), -L.rBuckler * 0.46, L.backZ + 0.008 * S]
        ];
        const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 16, 8, { profile: 'strap', aspect: 0.38, normalHint: [0, 0, -1] });
        const strap = markNamedPart(makeMesh(`buckler_back_strap_${side}`, strapGeo, matLeather));
        animGroup.add(strap);
        strapGeo.dispose();

        const buckle = makeMesh(`buckler_back_buckle_${side}`, buckleGeo, matGold);
        buckle.position.set(sx * (L.rBuckler * 0.64), 0, L.backZ - 0.030 * S);
        animGroup.add(buckle);
    }
    padGeo.dispose();
    buckleGeo.dispose();

    // 11. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, bossTipZ + L.rGem * 0.65], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}