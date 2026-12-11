// Asset: golden_sacred_finger_seal | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Golden Sacred Finger Seal — Chunky Vinyl-Chibi Sacred Signet Relic on Velvet-Inlaid Plinth
export const meta = {
    id: 'golden_sacred_finger_seal',
    name: 'Golden Sacred Finger Seal',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'sacred_relic', 'catalyst_seal'],
    sceneTags: ['seal', 'finger_seal', 'relic', 'ring', 'golden', 'sacred', 'paladin', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sealHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasHaloRings: { type: 'boolean', group: 'structure', default: true },
        hasWaxRibbon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Order Seal',
            values: { rarity: 'legendary', accentColor: '', sealHeight: 1.0, hasHaloRings: true, hasWaxRibbon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Initiate Signet',
            values: { rarity: 'rare', accentColor: '', sealHeight: 0.85, hasHaloRings: false, hasWaxRibbon: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Sovereign Seal',
            values: { rarity: 'legendary', accentColor: '', sealHeight: 1.20, hasHaloRings: true, hasWaxRibbon: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Radiant Vigil Seal',
            values: { rarity: 'epic', accentColor: '#FF9E2C', sealHeight: 1.05, hasHaloRings: true, hasWaxRibbon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sanctum Purity Seal',
            values: { rarity: 'epic', accentColor: '#00E5FF', sealHeight: 0.95, hasHaloRings: false, hasWaxRibbon: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'golden_aegis_greatsword', 'sacred_reliquary_altar', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVolumetricShellPair,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sealHeight = clamp(options.sealHeight, 0.85, 1.20, 1.0);
    const hasHaloRings = options.hasHaloRings !== undefined ? Boolean(options.hasHaloRings) : true;
    const hasWaxRibbon = options.hasWaxRibbon !== undefined ? Boolean(options.hasWaxRibbon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, sealHeight, hasHaloRings, hasWaxRibbon, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gold: '#C8A862', bronze: '#6A5B47', stone: '#6E7582', velvet: '#2F5FA8', wax: '#B83848', glow: '#4FC3F7' },
        epic: { gold: '#D8A94A', bronze: '#7A5835', stone: '#686D78', velvet: '#6B2F7E', wax: '#C93B4B', glow: '#B388FF' },
        legendary: { gold: '#E8B84B', bronze: '#8C5E2A', stone: '#737A86', velvet: '#A8283B', wax: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBandOuter = 0.110 * S;
    const rBandInner = 0.056 * S;
    const plinthH = 0.072 * S;
    const ringCenterY = plinthH + 0.018 * S + rBandOuter * 0.94 * sealHeight;
    const bezelY = ringCenterY + rBandOuter * 0.72 * sealHeight;
    const archTopY = bezelY + 0.125 * S * sealHeight;
    const coreY = bezelY + 0.088 * S * sealHeight;
    const maxBodyR = rBandOuter * 1.12;

    const L = strictLayout({
        S,
        sealHeight,
        rPlinthBase: 0.128 * S,
        rPlinthTop: 0.104 * S,
        plinthH,
        rBandOuter,
        rBandInner,
        bandDepth: 0.046 * S,
        ringCenterY,
        bezelY,
        rBezel: 0.052 * S,
        archTopY,
        coreY,
        rCore: 0.028 * S,
        maxBodyR,
        rHalo1: maxBodyR + 0.032 * S,
        rHalo2: maxBodyR + 0.056 * S,
        haloCenterY: ringCenterY + 0.032 * S
    });

    const matGold = makeMat('mat_seal_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoMode: 'warm'
    });
    const matHaloGold = makeMat('mat_halo_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'uniform'
    });
    const matBronze = makeMat('mat_bronze_trim', 'secondary_trim', {
        color: pal.bronze, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoMode: 'warm'
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.velvet, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matWax = makeMat('mat_wax_seal', 'organic_skin', {
        color: pal.wax, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
    });
    const matCoreGem = makeMat('mat_core_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCoreGem, { pulseHz: 1.15, pulseAmpRange: [0.85, 1.25] });

    const matCoreHalo = makeMat('mat_core_halo', 'glass_clear', {
        color: glowHex, roughness: 0.08, metalness: 0.04,
        transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matSigil = makeCanvasDecal('mat_seal_sigil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        const bg = ctx.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        bg.addColorStop(0, '#4E351A');
        bg.addColorStop(0.75, '#2E1E0F');
        bg.addColorStop(1, '#1C1208');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.014;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.54, cy + Math.sin(a) * r * 0.54);
            ctx.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
            ctx.stroke();
        }

        ctx.strokeStyle = '#FFE49E';
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.16, cy + r * 0.42);
        ctx.quadraticCurveTo(cx - r * 0.22, cy - r * 0.05, cx - r * 0.08, cy - r * 0.46);
        ctx.moveTo(cx + r * 0.16, cy + r * 0.42);
        ctx.quadraticCurveTo(cx + r * 0.22, cy - r * 0.05, cx + r * 0.08, cy - r * 0.46);
        ctx.stroke();

        ctx.fillStyle = '#FFF0B8';
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.04, r * 0.14, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = `bold ${Math.round(w * 0.08)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.fillStyle = '#F2C96B';
        ctx.fillText('LUX', cx, cy + r * 0.68, w * 0.45);
    }, {
        size: 512, clipCircle: true, roughness: 0.28, metalness: 0.46,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_seal_gold) matByName.mat_seal_gold.color.set(p.gold);
        if (matByName.mat_halo_gold) matByName.mat_halo_gold.color.set(p.gold);
        if (matByName.mat_bronze_trim) matByName.mat_bronze_trim.color.set(p.bronze);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(g);
            setDayEmissive(matByName.mat_core_gem, g, 0.42);
            setNightEmissive(matByName.mat_core_gem, g, 1.55);
        }
        if (matByName.mat_core_halo) {
            matByName.mat_core_halo.color.set(g);
            setDayEmissive(matByName.mat_core_halo, g, 0.25);
            setNightEmissive(matByName.mat_core_halo, g, 0.95);
        }
        if (matByName.mat_seal_sigil) {
            setDayEmissive(matByName.mat_seal_sigil, g, 0.18);
            setNightEmissive(matByName.mat_seal_sigil, g, 1.15);
        }
    });

    // 1. Stepped Octagonal Stone Plinth & Velvet Reliquary Cradle
    const baseTierGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinthBase, 0], [L.rPlinthBase * 0.96, L.plinthH * 0.42],
        [L.rPlinthBase * 0.88, L.plinthH * 0.56], [0, L.plinthH * 0.56]
    ], 8)), 0.12);
    animGroup.add(markNamedPart(makeMesh('plinth_base_tier', baseTierGeo, matStone)));
    baseTierGeo.dispose();

    const upperTierGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthH * 0.52], [L.rPlinthTop, L.plinthH * 0.52],
        [L.rPlinthTop * 0.95, L.plinthH * 0.92], [L.rPlinthTop * 0.88, L.plinthH], [0, L.plinthH]
    ], 8)), 0.12);
    animGroup.add(markNamedPart(makeMesh('plinth_upper_tier', upperTierGeo, matStone)));
    upperTierGeo.dispose();

    const velvetGeo = makeLatheProfile([
        [0, L.plinthH * 0.88], [L.rPlinthTop * 0.82, L.plinthH * 0.88],
        [L.rPlinthTop * 0.80, L.plinthH + 0.012 * S], [L.rPlinthTop * 0.58, L.plinthH + 0.022 * S],
        [0, L.plinthH + 0.024 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('plinth_velvet_cushion', velvetGeo, matVelvet)));
    velvetGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinthTop * 0.92, L.plinthH * 0.72], [L.rPlinthTop * 1.05, L.plinthH * 0.74],
        [L.rPlinthTop * 1.05, L.plinthH * 0.90], [L.rPlinthTop * 0.92, L.plinthH * 0.92]
    ], 16), 0.12);
    animGroup.add(makeMesh('plinth_trim_collar', collarGeo, matBronze));
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const rv = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matGold);
        rv.position.set(Math.cos(a) * L.rPlinthTop * 1.04, L.plinthH * 0.82, Math.sin(a) * L.rPlinthTop * 1.04);
        animGroup.add(rv);
    }

    // Twin Bronze Cradle Prongs embedding plinth into lower ring shoulders
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const prongPts = [
            [sgn * L.rPlinthTop * 0.62, L.plinthH * 0.76, 0],
            [sgn * L.rBandOuter * 0.74, L.plinthH + 0.032 * S, 0],
            [sgn * L.rBandOuter * 0.88, L.ringCenterY - L.rBandOuter * 0.36 * L.sealHeight, 0],
            [sgn * L.rBandOuter * 0.76, L.ringCenterY - L.rBandOuter * 0.22 * L.sealHeight, 0]
        ];
        const prongGeo = makeTaperedTube(prongPts, [0.012 * S, 0.011 * S, 0.009 * S, 0.007 * S], 10, 8, { profile: 'd_trim' });
        animGroup.add(makeMesh(`cradle_prong_${side}`, prongGeo, matBronze));
        prongGeo.dispose();
    }

    // 2. Hero Golden Sacred Finger Seal Signet Band (Watertight Beveled Extrude with Finger Hole)
    const outerPts = [];
    const innerPts = [];
    const ringSegs = 28;
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        const sinA = Math.sin(a);
        const topCrownBoost = sinA > 0 ? 1.0 + 0.28 * Math.pow(sinA, 1.5) : 1.0 - 0.12 * Math.pow(-sinA, 1.4);
        const ox = Math.cos(a) * L.rBandOuter * (1.0 + 0.08 * Math.max(0, sinA));
        const oy = sinA * L.rBandOuter * topCrownBoost * L.sealHeight;
        outerPts.push([ox, oy]);
    }
    for (let i = ringSegs - 1; i >= 0; i--) {
        const a = (i / ringSegs) * Math.PI * 2;
        innerPts.push([Math.cos(a) * L.rBandInner, Math.sin(a) * L.rBandInner * 0.96 - 0.010 * S]);
    }
    const bandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.bandDepth, 0.009 * S, {
        axis: 'z', holes: [innerPts], bevelSegments: 2, smoothBevel: true
    }), 0.14);
    const bandMesh = markNamedPart(makeMesh('seal_main_band', bandGeo, matGold));
    bandMesh.position.set(0, L.ringCenterY, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    // 3. Front & Back Signet Bezel Medallions + 512px Sacred Sigil Decals
    for (const [tag, sgn, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBezel * 1.10, 0], [L.rBezel * 1.14, 0.010 * S],
            [L.rBezel * 0.98, 0.018 * S], [L.rBezel * 0.86, 0.018 * S],
            [L.rBezel * 0.84, 0.012 * S], [0, 0.012 * S]
        ], 20), 0.14);
        const bezelMesh = markNamedPart(makeMesh(`seal_bezel_${tag}`, bezelGeo, matGold));
        bezelMesh.rotation.x = sgn * Math.PI * 0.5;
        bezelMesh.position.set(0, L.bezelY, sgn * (L.bandDepth * 0.5 - 0.004 * S));
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const plateGeo = makeLatheProfile([
            [0, 0], [L.rBezel * 0.84, 0], [L.rBezel * 0.84, 0.015 * S], [0, 0.015 * S]
        ], 18);
        const plateMesh = makeMesh(`seal_bezel_plate_${tag}`, plateGeo, matBronze);
        plateMesh.rotation.x = sgn * Math.PI * 0.5;
        plateMesh.position.set(0, L.bezelY, sgn * (L.bandDepth * 0.5 - 0.002 * S));
        animGroup.add(plateMesh);
        plateGeo.dispose();

        const decalD = L.rBezel * 1.54;
        mountSurfaceDecal(`decal_sacred_sigil_${tag}`, plateMesh, matSigil, [decalD, decalD], {
            face, shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    // 4. Sacred Twin-Finger Arch Crest & Shoulder Filigree Scrolls
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const fingerPts = [
            [sgn * L.rBandOuter * 0.56, L.bezelY - 0.020 * S, 0],
            [sgn * L.rBandOuter * 0.78, L.bezelY + 0.036 * S * L.sealHeight, 0.004 * S],
            [sgn * L.rBandOuter * 0.54, L.coreY + 0.014 * S, 0.002 * S],
            [sgn * L.rBandOuter * 0.20, L.archTopY, 0]
        ];
        const fingerGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            fingerPts, [0.016 * S, 0.014 * S, 0.011 * S, 0.006 * S], 14, 8, { profile: 'd_trim' }
        ), 0.14);
        animGroup.add(markNamedPart(makeMesh(`seal_finger_arch_${side}`, fingerGeo, matGold)));
        fingerGeo.dispose();

        const scrollPts = [
            [sgn * L.rBandOuter * 0.88, L.ringCenterY + 0.012 * S, 0],
            [sgn * L.rBandOuter * 1.12, L.ringCenterY + 0.048 * S * L.sealHeight, 0],
            [sgn * L.rBandOuter * 0.96, L.bezelY + 0.020 * S, 0],
            [sgn * L.rBandOuter * 0.72, L.bezelY + 0.012 * S, 0]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.009 * S, 0.010 * S, 0.008 * S, 0.006 * S], 12, 7, { profile: 'round' });
        animGroup.add(makeMesh(`seal_scroll_${side}`, scrollGeo, matBronze));
        scrollGeo.dispose();
    }

    // Domed Shoulder Beads (Front & Back Symmetry)
    for (let i = 0; i < 3; i++) {
        const yOff = L.ringCenterY + (i - 0.3) * 0.034 * S * L.sealHeight;
        const xOff = L.rBandOuter * (0.94 - i * 0.08);
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const bead = makeMesh(`seal_shoulder_bead_${side}_${i + 1}`, rivetGeo, matGold);
            bead.position.set(sgn * xOff, yOff, 0);
            bead.scale.set(0.95, 0.95, 1.45);
            animGroup.add(bead);
        }
    }
    rivetGeo.dispose();

    // 5. Levitating Sacred Core Crystal under core_pivot (Energy Core Contract)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.90 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rCore * 1.35], [L.rCore, 0], [0, L.rCore * 1.35]
    ], 6)), 0.16);
    const corePair = makeVolumetricShellPair('sacred_core_crystal', coreGeo, matCoreGem, matCoreHalo, {
        coreScale: 0.78, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(markNamedPart(corePair.group));
    coreGeo.dispose();

    // 6. Optional Orbiting Golden Halo Rings (Structure Knob 1)
    if (hasHaloRings) {
        const haloSpecs = [
            { name: 'ring_1_pivot', r: L.rHalo1, tilt: [0.22, 0, 0.14], rpm: 18, beads: 4 },
            { name: 'ring_2_pivot', r: L.rHalo2, tilt: [-0.18, 0, -0.16], rpm: -13, beads: 4 }
        ];
        const beadGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const [idx, hs] of haloSpecs.entries()) {
            const ringPivot = mountPivotAtLocal(hs.name, animGroup, [0, L.haloCenterY, 0], {
                role: 'halo_ring', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: hs.rpm, spinAxis: 'y' }
            });
            const ringOffset = makeOffsetGroup(ringPivot, `${hs.name}_offset`, { rot: hs.tilt, pos: [0, 0, 0] });
            const ringPts = [];
            for (let k = 0; k < 24; k++) {
                const a = (k / 24) * Math.PI * 2;
                ringPts.push([Math.cos(a) * hs.r, 0, Math.sin(a) * hs.r]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.0055 * S, 28, 7, { closed: true, profile: 'strap', aspect: 1.5 });
            const ringMesh = markNamedPart(makeMesh(`sacred_halo_ring_${idx + 1}`, ringGeo, matHaloGold));
            ringMesh.userData.allowFloat = true;
            ringOffset.add(ringMesh);
            ringGeo.dispose();

            for (let b = 0; b < hs.beads; b++) {
                const a = (b / hs.beads) * Math.PI * 2 + idx * 0.78;
                const bm = makeMesh(`halo_ring_${idx + 1}_node_${b + 1}`, beadGeo, matCoreGem, false);
                bm.position.set(Math.cos(a) * hs.r, 0, Math.sin(a) * hs.r);
                bm.userData.allowFloat = true;
                ringOffset.add(bm);
            }
        }
        beadGeo.dispose();
    }

    // 7. Optional Asymmetric Sacred Wax Seal & Draped Purity Ribbon (Structure Knob 2)
    if (hasWaxRibbon) {
        const waxGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.024 * S, 0.006 * S], [0.019 * S, 0.009 * S], [0, 0.008 * S]
        ], 14);
        const waxMesh = markNamedPart(makeMesh('plinth_wax_seal', waxGeo, matWax));
        waxMesh.position.set(L.rPlinthTop * 0.62, L.plinthH * 0.94, L.rPlinthTop * 0.56);
        waxMesh.rotation.set(0.35, 0.65, -0.22);
        animGroup.add(waxMesh);
        waxGeo.dispose();

        const ribbonPts = [
            [L.rPlinthTop * 0.60, L.plinthH * 0.96, L.rPlinthTop * 0.54],
            [L.rPlinthBase * 0.72, L.plinthH * 0.64, L.rPlinthBase * 0.68],
            [L.rPlinthBase * 0.80, L.plinthH * 0.30, L.rPlinthBase * 0.74],
            [L.rPlinthBase * 0.76, 0.012 * S, L.rPlinthBase * 0.84]
        ];
        const ribbonGeo = makeTaperedTube(ribbonPts, [0.013 * S, 0.014 * S, 0.013 * S, 0.010 * S], 12, 6, {
            profile: 'ribbon', aspect: 0.30, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh('sacred_purity_ribbon', ribbonGeo, matVelvet)));
        ribbonGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_seal_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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