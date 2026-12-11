// Asset: double_damage_rune | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Core + Dual Gyroscopic Rings

export const meta = {
    id: 'double_damage_rune',
    name: 'Double Damage Rune',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_buff'],
    sceneTags: ['rune', 'powerup', 'double_damage', 'buff', 'crystal', 'arcane', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 0.30, min: 0.22, max: 0.38, step: 0.04 },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        hasTwinBlades: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Double Damage', values: { rarity: 'epic', accentColor: '', crystalHeight: 0.30, hasOrbitRings: true, hasTwinBlades: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Rune Shard', values: { rarity: 'rare', accentColor: '', crystalHeight: 0.22, hasOrbitRings: false, hasTwinBlades: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Overdrive Relic', values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.38, hasOrbitRings: true, hasTwinBlades: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Surge', values: { rarity: 'epic', accentColor: '#00E5FF', crystalHeight: 0.32, hasOrbitRings: true, hasTwinBlades: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Twin-Blade Obelisk', values: { rarity: 'legendary', accentColor: '#FF9E2C', crystalHeight: 0.34, hasOrbitRings: false, hasTwinBlades: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['haste_wind_rune', 'shield_barrier_rune', 'arcane_mana_orb', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.22, 0.38, 0.30);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const hasTwinBlades = options.hasTwinBlades !== undefined ? Boolean(options.hasTwinBlades) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, hasOrbitRings, hasTwinBlades, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { core: '#00D8FF', glow: '#7CF2FF', metal: '#B8C4D0', iron: '#3A414A', stone: '#4B5360', trim: '#6A7485' },
        epic: { core: '#2F8BFF', glow: '#00E5FF', metal: '#D4A24C', iron: '#363C47', stone: '#3F4552', trim: '#5D6678' },
        legendary: { core: '#FF3B6B', glow: '#FF9E2C', metal: '#E6B84C', iron: '#332C35', stone: '#3D3842', trim: '#63596A' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.072 * S;
    const coreHoverGap = 0.032 * S;
    const cH = crystalHeight * S;
    const L = strictLayout({
        S,
        plinthH,
        rPlinth: 0.138 * S,
        rDish: 0.092 * S,
        coreHoverGap,
        crystalH: cH,
        rCrystal: 0.072 * S,
        coreY: plinthH + coreHoverGap + cH * 0.5,
        rProngBase: 0.114 * S,
        rProngMid: 0.138 * S,
        rProngTop: 0.110 * S,
        prongTopY: plinthH + 0.118 * S,
        plaqueSize: 0.082 * S,
        plaqueDepth: 0.016 * S,
        rRing1: 0.186 * S,
        rRing2: 0.218 * S
    });

    const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneTrim = makeMat('mat_rune_stone_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.04, microKind: 'stone'
    });
    const matMetal = makeMat('mat_rune_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_rune_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
    });
    const matCrystal = makeMat('mat_rune_crystal', 'primary_surface', {
        color: coreHex, roughness: 0.14, metalness: 0.18,
        clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matRing = makeMat('mat_rune_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });

    registerMaterialEffect(matGlow, {
        pulseHz: roleProfile.materialEffects ? roleProfile.materialEffects.pulseHz : 1.2,
        pulseAmpRange: [0.85, 1.25]
    });

    const matSigilDecal = makeCanvasDecal('mat_rune_sigil_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;

        const bgGrad = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        bgGrad.addColorStop(0, '#182A4A');
        bgGrad.addColorStop(0.75, '#0F172A');
        bgGrad.addColorStop(1, '#090D18');
        ctx.fillStyle = bgGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.91, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = '#B8E8FF';
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(sgn * -r * 0.42, r * 0.42);
            ctx.lineTo(sgn * r * 0.42, -r * 0.42);
            ctx.stroke();
        }
        ctx.restore();

        ctx.fillStyle = '#FFFFFF';
        ctx.strokeStyle = '#090D18';
        ctx.lineWidth = w * 0.035;
        ctx.font = `900 ${Math.round(w * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.strokeText('2X', cx, cy + h * 0.02, w * 0.68);
        ctx.fillText('2X', cx, cy + h * 0.02, w * 0.68);
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.22,
        metalness: 0.15,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
        if (matByName.mat_rune_stone_trim) matByName.mat_rune_stone_trim.color.set(p.trim);
        if (matByName.mat_rune_metal) matByName.mat_rune_metal.color.set(p.metal);
        if (matByName.mat_rune_ring) matByName.mat_rune_ring.color.set(p.metal);
        if (matByName.mat_rune_iron) matByName.mat_rune_iron.color.set(p.iron);
        if (matByName.mat_rune_crystal) {
            matByName.mat_rune_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_rune_crystal, cHex, 0.22);
            setNightEmissive(matByName.mat_rune_crystal, cHex, 0.85);
        }
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(gHex);
            setDayEmissive(matByName.mat_rune_glow, gHex, 0.45);
            setNightEmissive(matByName.mat_rune_glow, gHex, 1.55);
        }
        if (matByName.mat_rune_sigil_decal) {
            setDayEmissive(matByName.mat_rune_sigil_decal, gHex, 0.35);
            setNightEmissive(matByName.mat_rune_sigil_decal, gHex, 1.15);
        }
    });

    // ---- 1. Grounded Octagonal Plinth & Energy Cradle ----
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 1.02, L.plinthH * 0.24],
        [L.rPlinth * 0.88, L.plinthH * 0.36],
        [L.rPlinth * 0.84, L.plinthH * 0.78],
        [L.rPlinth * 0.74, L.plinthH],
        [L.rDish * 0.86, L.plinthH],
        [L.rDish * 0.68, L.plinthH * 0.76],
        [0, L.plinthH * 0.76]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('rune_base_plinth', plinthGeo, matStone)));
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rPlinth * 0.82, L.plinthH * 0.40],
        [L.rPlinth * 0.94, L.plinthH * 0.46],
        [L.rPlinth * 0.94, L.plinthH * 0.68],
        [L.rPlinth * 0.82, L.plinthH * 0.74],
        [L.rPlinth * 0.82, L.plinthH * 0.40]
    ], 8)));
    animGroup.add(markNamedPart(makeMesh('rune_base_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH * 0.74],
        [L.rDish * 0.76, L.plinthH * 0.74],
        [L.rDish * 0.84, L.plinthH + 0.008 * S],
        [L.rDish * 0.64, L.plinthH + 0.008 * S],
        [L.rDish * 0.50, L.plinthH * 0.84],
        [0, L.plinthH * 0.84]
    ], 16));
    animGroup.add(makeMesh('rune_cradle_dish', dishGeo, matStoneTrim));
    dishGeo.dispose();

    const emitterGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH * 0.82],
        [L.rDish * 0.44, L.plinthH * 0.82],
        [L.rDish * 0.34, L.plinthH + 0.014 * S],
        [0, L.plinthH + 0.022 * S]
    ], 8)));
    animGroup.add(makeMesh('rune_cradle_emitter', emitterGeo, matGlow, false));
    emitterGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.052 * S, 0.008 * S, 2, 2.3));
    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang);
        const s = Math.sin(ang);

        const foot = makeMesh(`rune_foot_clasp_${i + 1}`, footGeo, matIron);
        foot.position.set(c * (L.rPlinth * 0.90), 0.018 * S, s * (L.rPlinth * 0.90));
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);

        const rivet = makeMesh(`rune_base_rivet_${i + 1}`, rivetGeo, matMetal);
        const angR = i * Math.PI * 0.5;
        rivet.position.set(Math.cos(angR) * (L.rPlinth * 0.92), L.plinthH * 0.57, Math.sin(angR) * (L.rPlinth * 0.92));
        animGroup.add(rivet);

        const prongPts = [
            [c * (L.rPlinth * 0.72), L.plinthH * 0.62, s * (L.rPlinth * 0.72)],
            [c * L.rProngBase, L.plinthH + 0.018 * S, s * L.rProngBase],
            [c * L.rProngMid, L.plinthH + 0.068 * S, s * L.rProngMid],
            [c * L.rProngTop, L.prongTopY, s * L.rProngTop]
        ];
        const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            prongPts,
            [0.015 * S, 0.013 * S, 0.011 * S, 0.007 * S],
            12,
            6,
            { profile: 'strap', aspect: 1.5 }
        ));
        animGroup.add(makeMesh(`rune_cradle_prong_${i + 1}`, prongGeo, matMetal));
        prongGeo.dispose();
    }
    footGeo.dispose();
    rivetGeo.dispose();

    // ---- 2. Floating Faceted Double-Damage Rune Core (core_pivot) ----
    const spinBase = roleProfile.idleMotion ? roleProfile.idleMotion.spinRpm : 14;
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: Math.max(10, Math.min(24, spinBase)), spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    });
    markNamedPart(corePivot);

    const halfCH = L.crystalH * 0.5;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfCH],
        [L.rCrystal * 0.58, -halfCH * 0.56],
        [L.rCrystal, -halfCH * 0.14],
        [L.rCrystal * 1.04, halfCH * 0.16],
        [L.rCrystal * 0.62, halfCH * 0.64],
        [0, halfCH]
    ], 8, [1.0, 1.0, 0.84])));
    const crystalMesh = makeMesh('rune_core_crystal', crystalGeo, matCrystal);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(crystalMesh));
    crystalGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rCrystal * 0.88, -0.011 * S],
        [L.rCrystal * 1.12, -0.007 * S],
        [L.rCrystal * 1.12, 0.007 * S],
        [L.rCrystal * 0.88, 0.011 * S],
        [L.rCrystal * 0.88, -0.011 * S]
    ], 8, [1.0, 1.0, 0.84])));
    for (const [tag, yOff, sc] of [['upper', halfCH * 0.42, 0.82], ['lower', -halfCH * 0.42, 0.80]]) {
        const band = makeMesh(`rune_core_band_${tag}`, bandGeo, matMetal);
        band.position.set(0, yOff, 0);
        band.scale.set(sc, 1.0, sc);
        band.userData.allowFloat = true;
        corePivot.add(band);
    }
    bandGeo.dispose();

    const crownCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, halfCH * 0.80],
        [L.rCrystal * 0.42, halfCH * 0.78],
        [L.rCrystal * 0.24, halfCH * 0.96],
        [0, halfCH + 0.018 * S]
    ], 8)));
    const crownCap = makeMesh('rune_core_crown_cap', crownCapGeo, matGlow, false);
    crownCap.userData.allowFloat = true;
    corePivot.add(crownCap);
    crownCapGeo.dispose();

    // Front & Back Sculpted Medallions + 512px "2X" Rune Sigil Decals
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.plaqueSize, L.plaqueSize, L.plaqueDepth, 0.005 * S,
        { segments: 2, smoothness: 2.35, flatAxes: ['z'] }
    ));
    const plaqueZ = L.rCrystal * 0.84;
    for (const [tag, sgn, face] of [['f', 1, '+z'], ['b', -1, '-z']]) {
        const plaque = makeMesh(`rune_emblem_plaque_${tag}`, plaqueGeo, matIron);
        plaque.position.set(0, 0, sgn * plaqueZ);
        plaque.userData.allowFloat = true;
        corePivot.add(markNamedPart(plaque));

        const decalMesh = mountSurfaceDecal(
            `rune_sigil_decal_${tag}`,
            plaque,
            matSigilDecal,
            [L.plaqueSize * 0.86, L.plaqueSize * 0.86],
            { face, shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: corePivot }
        );
        if (decalMesh) decalMesh.userData.allowFloat = true;
    }
    plaqueGeo.dispose();

    // ---- 3. Twin Flanking Damage-Blade Crystal Spurs (Structure Knob) ----
    if (hasTwinBlades) {
        const bladePts = [
            [-0.012 * S, -halfCH * 0.56],
            [0.014 * S, -halfCH * 0.44],
            [0.026 * S, halfCH * 0.18],
            [0.010 * S, halfCH * 0.78],
            [-0.016 * S, halfCH * 0.42],
            [-0.020 * S, -halfCH * 0.16]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.018 * S, 0.004 * S, {
            bevelSegments: 2, smoothBevel: false
        }));
        const hiltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.032 * S, 0.005 * S, 2, 2.3));
        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const blade = makeMesh(`rune_twin_blade_${side}`, bladeGeo, matCrystal);
            blade.position.set(sgn * (L.rCrystal * 1.18), 0.006 * S, 0);
            blade.rotation.z = -sgn * 0.18;
            if (sgn < 0) blade.rotation.y = Math.PI;
            blade.userData.allowFloat = true;
            corePivot.add(markNamedPart(blade));

            const hilt = makeMesh(`rune_blade_collar_${side}`, hiltGeo, matMetal);
            hilt.position.set(sgn * (L.rCrystal * 1.06), -halfCH * 0.34, 0);
            hilt.rotation.z = -sgn * 0.18;
            hilt.userData.allowFloat = true;
            corePivot.add(hilt);

            const spark = makeMesh(`rune_blade_spark_${side}`, sparkGeo, matGlow, false);
            spark.position.set(sgn * (L.rCrystal * 1.34), halfCH * 0.56, 0);
            spark.userData.allowFloat = true;
            corePivot.add(spark);
        }
        bladeGeo.dispose();
        hiltGeo.dispose();
        sparkGeo.dispose();
    }

    // ---- 4. Dual Counter-Tilted Gyroscopic Power Rings (Structure Knob) ----
    if (hasOrbitRings) {
        const buildRingPoints = (radius, segs) => {
            const pts = [];
            for (let i = 0; i < segs; i++) {
                const a = (i / segs) * Math.PI * 2;
                pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
            }
            return pts;
        };

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
        });
        markNamedPart(ring1Pivot);
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.22] });

        const ring1Geo = bakeConvexEdgeHighlight(makeTaperedTube(
            buildRingPoints(L.rRing1, 24),
            0.009 * S,
            24,
            6,
            { closed: true, profile: 'strap', aspect: 1.7 }
        ));
        const ring1Mesh = makeMesh('rune_orbit_ring_1', ring1Geo, matRing);
        ring1Mesh.userData.allowFloat = true;
        ring1Offset.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const node = makeMesh(`rune_ring1_node_${i + 1}`, nodeGeo, matGlow, false);
            node.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            node.userData.allowFloat = true;
            ring1Offset.add(node);
        }
        nodeGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            axes: ['y'],
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
        });
        markNamedPart(ring2Pivot);
        const ring2Offset = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.34, 0, -0.24] });

        const ring2Geo = bakeConvexEdgeHighlight(makeTaperedTube(
            buildRingPoints(L.rRing2, 28),
            0.007 * S,
            28,
            6,
            { closed: true, profile: 'd_trim', aspect: 1.5 }
        ));
        const ring2Mesh = makeMesh('rune_orbit_ring_2', ring2Geo, matRing);
        ring2Mesh.userData.allowFloat = true;
        ring2Offset.add(ring2Mesh);
        ring2Geo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.028 * S],
            [0.014 * S, 0],
            [0, 0.032 * S]
        ], 6)));
        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI;
            const shard = makeMesh(`rune_ring2_shard_${i + 1}`, shardGeo, matCrystal);
            shard.position.set(Math.cos(a) * L.rRing2, 0, Math.sin(a) * L.rRing2);
            shard.userData.allowFloat = true;
            ring2Offset.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_rune_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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