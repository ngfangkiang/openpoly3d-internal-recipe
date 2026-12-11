// Asset: wizard_magic_ring | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Upright ornate archmage signet ring (XY plane) with raised 4-claw crown bezel, faceted crystal core_pivot,
// embossed rune medallions, optional orbiting arcane halo (ring_1_pivot), and optional octagonal velvet reliquary cradle.

export const meta = {
    id: 'wizard_magic_ring',
    name: 'Wizard Magic Ring',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_relic', 'arcane_focus'],
    sceneTags: ['ring', 'wizard', 'magic', 'relic', 'loot', 'pickup', 'arcane', 'fantasy', 'jewelry', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bandWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasArcaneHalo: { type: 'boolean', group: 'structure', default: true },
        hasDisplayCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Archmage Signet',
            values: { rarity: 'epic', accentColor: '', bandWidth: 1.0, hasArcaneHalo: true, hasDisplayCradle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Band',
            values: { rarity: 'rare', accentColor: '', bandWidth: 0.80, hasArcaneHalo: false, hasDisplayCradle: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Sovereign Relic Ring',
            values: { rarity: 'legendary', accentColor: '', bandWidth: 1.24, hasArcaneHalo: true, hasDisplayCradle: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Awakened Night Signet',
            values: { rarity: 'epic', accentColor: '#00E5FF', bandWidth: 1.05, hasArcaneHalo: true, hasDisplayCradle: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Crimson Signet',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', bandWidth: 1.15, hasArcaneHalo: false, hasDisplayCradle: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['archmage_spellbook_tome', 'arcane_mana_potion', 'crystal_wizard_staff', 'runic_teleport_sigil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeCogPoints,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bandWidth = clamp(options.bandWidth, 0.78, 1.28, 1.0);
    const hasArcaneHalo = options.hasArcaneHalo !== undefined ? Boolean(options.hasArcaneHalo) : true;
    const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bandWidth, hasArcaneHalo, hasDisplayCradle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { metal: '#B8C4D0', metalDark: '#6C7886', enamel: '#244E9C', velvet: '#1F3A68', stone: '#586270', gem: '#00D4FF' },
        epic: { metal: '#D4A24C', metalDark: '#8F6A2E', enamel: '#4A256E', velvet: '#3D1E5A', stone: '#565A66', gem: '#B85CFF' },
        legendary: { metal: '#E6B54C', metalDark: '#9A6B24', enamel: '#6B1C30', velvet: '#4E1424', stone: '#464A54', gem: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const bwScale = 0.85 + 0.15 * bandWidth;
    const plinthHVal = hasDisplayCradle ? 0.062 * S : 0;
    const cushionTopVal = hasDisplayCradle ? plinthHVal + 0.018 * S : 0;
    const rRingVal = 0.132 * S;
    const rTubeVal = 0.028 * S * bwScale;
    const ringCenterYVal = hasDisplayCradle ? cushionTopVal + rRingVal + rTubeVal * 0.42 : rRingVal + rTubeVal * 0.88;
    const bezelYVal = ringCenterYVal + rRingVal + rTubeVal * 0.62;
    const bezelHVal = 0.044 * S;

    const L = strictLayout({
        S,
        bandWidth,
        rRing: rRingVal,
        rTube: rTubeVal,
        rInner: rRingVal - rTubeVal * 0.86,
        bandDepth: 0.068 * S * bandWidth,
        plinthH: plinthHVal,
        rPlinth: 0.178 * S,
        cushionTopY: cushionTopVal,
        ringCenterY: ringCenterYVal,
        bezelY: bezelYVal,
        rBezel: 0.056 * S * (0.88 + 0.12 * bandWidth),
        bezelH: bezelHVal,
        gemCenterY: bezelYVal + bezelHVal + 0.036 * S,
        rGem: 0.048 * S * (0.90 + 0.10 * bandWidth),
        gemHalfH: 0.064 * S,
        rBoss: 0.028 * S * bwScale,
        bossThick: 0.014 * S,
        rHalo: 0.236 * S
    });

    const matMetal = makeMat('mat_ring_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matMetalDark = makeMat('mat_ring_metal_dark', 'secondary_trim', {
        color: pal.metalDark,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.82
    });
    const matEnamel = makeMat('mat_ring_enamel', 'primary_surface', {
        color: pal.enamel,
        roughness: 0.36,
        metalness: 0.14
    });
    const matVelvet = makeMat('mat_ring_velvet', 'cloth_accent', {
        color: pal.velvet,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matStone = makeMat('mat_ring_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });
    const matGemCore = makeMat('mat_ring_gem_core', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.16,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGemShell = makeMat('mat_ring_gem_shell', 'glass_clear', {
        color: '#E6F7FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matHaloRune = makeMat('mat_ring_halo_rune', 'emissive_core', {
        color: gemHex,
        roughness: 0.18,
        metalness: 0.20,
        aoAxis: 'radial_y',
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_ring_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.42;
        ctx.fillStyle = '#251738';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#9BF0FF';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * r * 0.68;
            const py = cy + Math.sin(a) * r * 0.68;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            ctx.moveTo(cx + Math.cos(a) * r * 0.22, cy + Math.sin(a) * r * 0.22);
            ctx.lineTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
        }
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.28,
        metalness: 0.22,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.15 : 0.22,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ring_metal) matByName.mat_ring_metal.color.set(p.metal);
        if (matByName.mat_ring_metal_dark) matByName.mat_ring_metal_dark.color.set(p.metalDark);
        if (matByName.mat_ring_enamel) matByName.mat_ring_enamel.color.set(p.enamel);
        if (matByName.mat_ring_velvet) matByName.mat_ring_velvet.color.set(p.velvet);
        if (matByName.mat_ring_stone) matByName.mat_ring_stone.color.set(p.stone);
        if (matByName.mat_ring_gem_core) {
            matByName.mat_ring_gem_core.color.set(g);
            setDayEmissive(matByName.mat_ring_gem_core, g, 0.42);
            setNightEmissive(matByName.mat_ring_gem_core, g, 1.55);
        }
        if (matByName.mat_ring_halo_rune) {
            matByName.mat_ring_halo_rune.color.set(g);
            setDayEmissive(matByName.mat_ring_halo_rune, g, 0.32);
            setNightEmissive(matByName.mat_ring_halo_rune, g, 1.45);
        }
        if (matByName.mat_ring_rune_decal) {
            setDayEmissive(matByName.mat_ring_rune_decal, g, 0.22);
            setNightEmissive(matByName.mat_ring_rune_decal, g, 1.15);
        }
    });

    // Helper: outer shank radius at angle a (0 = +X, PI/2 = +Y top crown)
    const evalOuterShankR = (a) => {
        const topBoost = Math.pow(Math.max(0, Math.sin(a)), 2) * L.rTube * 0.42;
        const sideBoost = Math.pow(Math.abs(Math.cos(a)), 2) * L.rTube * 0.14;
        return L.rRing + L.rTube + topBoost + sideBoost;
    };

    // 1. Primary Sculpted Ring Shank (watertight beveled extrusion with inner finger aperture)
    const outerPts = [];
    const segOuter = 32;
    const flatBottomY = -(L.rRing + L.rTube * 0.88);
    for (let i = 0; i < segOuter; i++) {
        const a = (i / segOuter) * Math.PI * 2;
        const r = evalOuterShankR(a);
        const px = Math.cos(a) * r;
        const py = Math.max(flatBottomY, Math.sin(a) * r);
        outerPts.push([px, py]);
    }
    const innerPts = [];
    const segInner = 24;
    for (let i = 0; i < segInner; i++) {
        const a = -(i / segInner) * Math.PI * 2;
        innerPts.push([Math.cos(a) * L.rInner, Math.sin(a) * L.rInner]);
    }
    const shankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.bandDepth, 0.009 * S, {
        axis: 'z',
        holes: [innerPts],
        bevelSegments: 2,
        smoothBevel: true,
        bevelHighlight: 0.16
    }));
    const shankMesh = markNamedPart(makeMesh('ring_shank_main', shankGeo, matMetal));
    shankMesh.position.set(0, L.ringCenterY, 0);
    animGroup.add(shankMesh);
    shankGeo.dispose();

    // 2. Outer Enamel Channel & Front/Back Filigree Rim Borders
    const enamelPts = [];
    const rimFrontPts = [];
    const rimBackPts = [];
    const segTrack = 28;
    for (let i = 0; i < segTrack; i++) {
        const a = (i / segTrack) * Math.PI * 2;
        const r = evalOuterShankR(a) + 0.003 * S;
        const px = Math.cos(a) * r;
        const py = Math.max(flatBottomY - 0.002 * S, Math.sin(a) * r) + L.ringCenterY;
        enamelPts.push([px, py, 0]);
        rimFrontPts.push([px, py, L.bandDepth * 0.34]);
        rimBackPts.push([px, py, -L.bandDepth * 0.34]);
    }
    const enamelGeo = makeTaperedTube(enamelPts, 0.009 * S, 28, 6, {
        closed: true,
        profile: 'strap',
        aspect: 1.55 * bandWidth,
        normalHint: [0, 0, 1]
    });
    animGroup.add(markNamedPart(makeMesh('ring_enamel_channel', enamelGeo, matEnamel)));
    enamelGeo.dispose();

    const rimFGeo = makeTaperedTube(rimFrontPts, 0.0055 * S, 28, 6, { closed: true, profile: 'round', normalHint: [0, 0, 1] });
    animGroup.add(makeMesh('ring_rim_filigree_f', rimFGeo, matMetalDark));
    rimFGeo.dispose();

    const rimBGeo = makeTaperedTube(rimBackPts, 0.0055 * S, 28, 6, { closed: true, profile: 'round', normalHint: [0, 0, 1] });
    animGroup.add(makeMesh('ring_rim_filigree_b', rimBGeo, matMetalDark));
    rimBGeo.dispose();

    // 3. Symmetrical Ornate Shoulder Scrolls, Side Bezels, Side Gems & Band Rivets
    const sideBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.023 * S, 0.012 * S], [0.017 * S, 0.016 * S], [0, 0.010 * S]
    ], 8));
    const sideGemRaw = new THREE.OctahedronGeometry(0.014 * S, 0);
    const sideGemGeo = makeFaceted(sideGemRaw);
    const studGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const scrollPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const ang = (0.14 + u * 0.30) * Math.PI;
            const r = evalOuterShankR(ang) + (0.008 + Math.sin(u * Math.PI) * 0.012) * S;
            scrollPts.push([sgn * Math.cos(ang) * r, L.ringCenterY + Math.sin(ang) * r, 0]);
        }
        const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            scrollPts,
            [0.009 * S, 0.014 * S, 0.016 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S],
            12, 8, { profile: 'strap', aspect: 1.5 * bandWidth, normalHint: [0, 0, 1] }
        ));
        animGroup.add(markNamedPart(makeMesh(`ring_shoulder_scroll_${tag}`, scrollGeo, matMetal)));
        scrollGeo.dispose();

        const angSide = 0.26 * Math.PI;
        const rSide = evalOuterShankR(angSide) + 0.008 * S;
        const sx = sgn * Math.cos(angSide) * rSide;
        const sy = L.ringCenterY + Math.sin(angSide) * rSide;
        const rotZ = -sgn * (Math.PI * 0.5 - angSide);

        const sBezel = makeMesh(`ring_side_bezel_${tag}`, sideBezelGeo, matMetalDark);
        sBezel.position.set(sx, sy, 0);
        sBezel.rotation.z = rotZ;
        animGroup.add(sBezel);

        const sGem = makeMesh(`ring_side_gem_${tag}`, sideGemGeo, matGemCore, false);
        sGem.position.set(sx + sgn * Math.cos(angSide) * 0.014 * S, sy + Math.sin(angSide) * 0.014 * S, 0);
        sGem.rotation.z = rotZ;
        animGroup.add(sGem);

        for (const [ri, rAng] of [[1, 0.02 * Math.PI], [2, -0.18 * Math.PI]]) {
            const rr = evalOuterShankR(rAng) + 0.004 * S;
            for (const [zTag, zSgn] of [['f', 1], ['b', -1]]) {
                const stud = makeMesh(`ring_stud_${tag}_${ri}_${zTag}`, studGeo, matMetal);
                stud.position.set(sgn * Math.cos(rAng) * rr, L.ringCenterY + Math.sin(rAng) * rr, zSgn * L.bandDepth * 0.36);
                animGroup.add(stud);
            }
        }
    }
    sideBezelGeo.dispose();
    sideGemGeo.dispose();
    studGeo.dispose();

    // 4. Raised Crown Bezel Cup, Fluted Collar, Front/Back Rune Bosses & 4 Claw Prongs
    const bezelCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S], [L.rBezel * 0.76, -0.016 * S], [L.rBezel * 0.96, 0.008 * S],
        [L.rBezel * 0.88, L.bezelH * 0.55], [L.rBezel * 1.12, L.bezelH],
        [L.rBezel * 0.86, L.bezelH], [L.rBezel * 0.70, L.bezelH * 0.65], [0, L.bezelH * 0.62]
    ], 16));
    const bezelCup = markNamedPart(makeMesh('ring_bezel_cup', bezelCupGeo, matMetal));
    bezelCup.position.set(0, L.bezelY, 0);
    animGroup.add(bezelCup);
    bezelCupGeo.dispose();

    const cogPts = makeCogPoints(12, L.rBezel * 1.06, L.rBezel * 0.88, 0.45);
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.014 * S, 0.003 * S, {
        axis: 'y',
        bevelSegments: 1,
        smoothBevel: true
    }));
    const bezelCollar = makeMesh('ring_bezel_collar', collarGeo, matMetalDark);
    bezelCollar.position.set(0, L.bezelY + L.bezelH * 0.46, 0);
    animGroup.add(bezelCollar);
    collarGeo.dispose();

    const lensGeo = makeLatheProfile([
        [0, 0], [L.rBezel * 0.68, 0], [L.rBezel * 0.56, 0.012 * S], [0, 0.016 * S]
    ], 12);
    const bezelLens = makeMesh('ring_bezel_lens', lensGeo, matGemCore, false);
    bezelLens.position.set(0, L.bezelY + L.bezelH * 0.60, 0);
    animGroup.add(bezelLens);
    lensGeo.dispose();

    // Front & Back circular rune crest bosses with mounted circular canvas decals
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoss, 0], [L.rBoss * 0.94, L.bossThick], [0, L.bossThick]
    ], 16));
    for (const [tag, zSgn, face] of [['f', 1, '+z'], ['b', -1, '-z']]) {
        const boss = markNamedPart(makeMesh(`ring_rune_boss_${tag}`, bossGeo, matMetalDark));
        boss.position.set(0, L.bezelY + L.bezelH * 0.36, zSgn * (L.bandDepth * 0.44));
        boss.rotation.x = zSgn * Math.PI * 0.5;
        animGroup.add(boss);
        mountSurfaceDecal(`ring_rune_sigil_${tag}`, boss, matRuneDecal, [L.rBoss * 1.56, L.rBoss * 1.56], {
            face,
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }
    bossGeo.dispose();

    // 4 Sculpted Dragon-Claw Prongs gripping around the faceted arcane gem
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const clawPts = [
            [c * L.rBezel * 0.88, L.bezelY + L.bezelH * 0.65, s * L.rBezel * 0.88],
            [c * (L.rGem * 1.24), L.gemCenterY - L.gemHalfH * 0.25, s * (L.rGem * 1.24)],
            [c * (L.rGem * 1.22), L.gemCenterY + L.gemHalfH * 0.28, s * (L.rGem * 1.22)],
            [c * (L.rGem * 0.92), L.gemCenterY + L.gemHalfH * 0.66, s * (L.rGem * 0.92)]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            clawPts,
            [0.011 * S, 0.010 * S, 0.008 * S, 0.004 * S],
            10, 6, { profile: 'round' }
        ));
        animGroup.add(makeMesh(`ring_crown_claw_${i + 1}`, clawGeo, matMetal));
        clawGeo.dispose();
    }

    // 5. Arcane Crystal Core (core_pivot -> faceted inner core + clear outer crystal shell)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.0 }
    });
    const gemCoreRaw = makeLatheProfile([
        [0, -L.gemHalfH * 0.82],
        [L.rGem * 0.82, -L.gemHalfH * 0.14],
        [L.rGem * 0.86, L.gemHalfH * 0.16],
        [L.rGem * 0.44, L.gemHalfH * 0.72],
        [0, L.gemHalfH * 0.96]
    ], 8);
    const gemCoreGeo = makeFaceted(gemCoreRaw);
    const gemCoreMesh = markNamedPart(makeMesh('ring_arcane_gem_core', gemCoreGeo, matGemCore, false));
    gemCoreMesh.userData.allowFloat = true;
    corePivot.add(gemCoreMesh);
    gemCoreGeo.dispose();

    const gemShellRaw = makeLatheProfile([
        [0, -L.gemHalfH * 0.96],
        [L.rGem * 1.02, -L.gemHalfH * 0.18],
        [L.rGem * 1.04, L.gemHalfH * 0.18],
        [L.rGem * 0.56, L.gemHalfH * 0.80],
        [0, L.gemHalfH * 1.10]
    ], 8);
    const gemShellGeo = makeFaceted(gemShellRaw);
    const gemShellMesh = markNamedPart(makeMesh('ring_arcane_gem_shell', gemShellGeo, matGemShell, false));
    gemShellMesh.userData.allowFloat = true;
    corePivot.add(gemShellMesh);
    gemShellGeo.dispose();

    // 6. Optional Orbiting Arcane Rune Halo (ring_1_pivot, strictly outside maxBodyOuterR + 0.025*S)
    if (hasArcaneHalo) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y' }
        });
        const haloTilt = makeOffsetGroup(ring1Pivot, 'ring_1_tilt_offset', { rot: [0.14, 0, 0.08] });

        const haloBandGeo = makeLatheProfile([
            [L.rHalo - 0.008 * S, -0.008 * S],
            [L.rHalo + 0.008 * S, -0.008 * S],
            [L.rHalo + 0.011 * S, 0],
            [L.rHalo + 0.008 * S, 0.008 * S],
            [L.rHalo - 0.008 * S, 0.008 * S],
            [L.rHalo - 0.011 * S, 0],
            [L.rHalo - 0.008 * S, -0.008 * S]
        ], 28);
        const haloBand = markNamedPart(makeMesh('ring_arcane_halo_band', haloBandGeo, matHaloRune, false));
        haloBand.userData.allowFloat = true;
        haloTilt.add(haloBand);
        haloBandGeo.dispose();

        const shardRaw = makeLatheProfile([
            [0, -0.022 * S], [0.012 * S, 0], [0, 0.026 * S]
        ], 6);
        const shardGeo = makeFaceted(shardRaw);
        const nodeGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.2);

        for (let i = 0; i < 4; i++) {
            const aShard = (i * Math.PI) * 0.5;
            const shard = makeMesh(`ring_halo_shard_${i + 1}`, shardGeo, matGemCore, false);
            shard.position.set(Math.cos(aShard) * (L.rHalo + 0.004 * S), 0.012 * S, Math.sin(aShard) * (L.rHalo + 0.004 * S));
            shard.rotation.y = -aShard;
            shard.userData.allowFloat = true;
            haloTilt.add(shard);

            const aNode = aShard + Math.PI * 0.25;
            const node = makeMesh(`ring_halo_marker_${i + 1}`, nodeGeo, matMetal);
            node.position.set(Math.cos(aNode) * L.rHalo, 0, Math.sin(aNode) * L.rHalo);
            node.rotation.set(Math.PI * 0.25, -aNode, Math.PI * 0.25);
            node.userData.allowFloat = true;
            haloTilt.add(node);
        }
        shardGeo.dispose();
        nodeGeo.dispose();
    }

    // 7. Optional Octagonal Stone & Velvet Reliquary Display Cradle
    if (hasDisplayCradle) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.96, L.plinthH * 0.55],
            [L.rPlinth * 0.84, L.plinthH], [0, L.plinthH]
        ], 8));
        const plinthMesh = markNamedPart(makeMesh('ring_cradle_plinth', plinthGeo, matStone));
        plinthMesh.rotation.y = Math.PI / 8;
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinth * 0.68, L.plinthH - 0.004 * S],
            [L.rPlinth * 0.88, L.plinthH - 0.004 * S],
            [L.rPlinth * 0.86, L.plinthH + 0.014 * S],
            [L.rPlinth * 0.72, L.plinthH + 0.016 * S],
            [L.rPlinth * 0.68, L.plinthH - 0.004 * S]
        ], 8));
        const rimMesh = makeMesh('ring_cradle_brass_rim', rimGeo, matMetal);
        rimMesh.rotation.y = Math.PI / 8;
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const velvetGeo = makeLatheProfile([
            [0, L.plinthH - 0.002 * S],
            [L.rPlinth * 0.73, L.plinthH - 0.002 * S],
            [L.rPlinth * 0.70, L.plinthH + 0.015 * S],
            [L.rPlinth * 0.42, L.cushionTopY + 0.004 * S],
            [0, L.cushionTopY + 0.006 * S]
        ], 12);
        animGroup.add(markNamedPart(makeMesh('ring_cradle_velvet', velvetGeo, matVelvet)));
        velvetGeo.dispose();

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.036 * S, 0.026 * S, 0.006 * S, 2, 2.3));
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const clasp = makeMesh(`ring_cradle_clasp_${i + 1}`, claspGeo, matMetalDark);
            clasp.position.set(Math.cos(a) * L.rPlinth * 0.86, L.plinthH * 0.52, Math.sin(a) * L.rPlinth * 0.86);
            clasp.rotation.y = -a + Math.PI * 0.25;
            animGroup.add(clasp);
        }
        claspGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_magic_ring_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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