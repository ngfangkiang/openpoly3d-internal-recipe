// Asset: focus_prism_crystal | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'focus_prism_crystal',
    name: 'Focus Prism Crystal',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'powerup_buff', 'arcane_focus'],
    sceneTags: ['prism', 'crystal', 'focus', 'relic', 'powerup', 'pickup', 'arcane', 'magic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.48, step: 0.04 },
        facetSides: { type: 'select', group: 'structure', default: '6', options: ['4', '6', '8'] },
        hasOrbitRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Arcane Hex Prism',
            values: { rarity: 'epic', accentColor: '', crystalHeight: 0.36, facetSides: '6', hasOrbitRings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Focus Shard',
            values: { rarity: 'rare', accentColor: '', crystalHeight: 0.28, facetSides: '4', hasOrbitRings: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Astral Prism',
            values: { rarity: 'legendary', accentColor: '', crystalHeight: 0.48, facetSides: '8', hasOrbitRings: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Resonant Night Core',
            values: { rarity: 'epic', accentColor: '#00E5FF', crystalHeight: 0.40, facetSides: '6', hasOrbitRings: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crimson Obelisk Relic',
            values: { rarity: 'legendary', accentColor: '#FF3B6B', crystalHeight: 0.32, facetSides: '8', hasOrbitRings: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mana_surge_orb', 'arcane_rune_pedestal', 'golden_elixir_flask', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 0.28, 0.48, 0.36);
    const facetSides = pick(String(options.facetSides ?? '6'), ['4', '6', '8'], '6');
    const sides = Number(facetSides);
    const hasOrbitRings = options.hasOrbitRings !== undefined ? Boolean(options.hasOrbitRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, crystalHeight, facetSides, hasOrbitRings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#00E5FF', shell: '#9CEEFF', shard: '#2F81F7', metal: '#B8C4D0', trim: '#46505E', stone: '#68717E' },
        epic: { core: '#A855F7', shell: '#DFC4FF', shard: '#6D28D9', metal: '#D4A24C', trim: '#3D354A', stone: '#5A5566' },
        legendary: { core: '#FF9E2C', shell: '#FFE2B3', shard: '#FF3B6B', metal: '#E6B84C', trim: '#4A362C', stone: '#524B54' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rCrystalRaw = Math.min(0.112, Math.max(0.076, crystalHeight * 0.25));
    const rRing1Raw = Math.max(rCrystalRaw + 0.048, crystalHeight * 0.34);

    const L = strictLayout({
        S,
        sides,
        plinthH: 0.086 * S,
        rPlinthBot: 0.138 * S,
        rPlinthMid: 0.122 * S,
        rPlinthTop: 0.104 * S,
        cradleH: 0.032 * S,
        cradleTopY: 0.118 * S,
        crystalH: crystalHeight * S,
        rCrystal: rCrystalRaw * S,
        crystalBotY: 0.136 * S,
        coreCenterY: (0.136 + crystalHeight * 0.5) * S,
        rRing1: rRing1Raw * S,
        rRing2: (rRing1Raw + 0.030) * S,
        rBezel: 0.025 * S
    });

    const matStone = makeMat('mat_prism_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_prism_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matMetal = makeMat('mat_prism_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matRing = makeMat('mat_prism_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y', microKind: 'metal'
    });
    const matShard = makeMat('mat_prism_shard', 'primary_surface', {
        color: pal.shard, roughness: 0.16, metalness: 0.14, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matCrystal = makeMat('mat_prism_shell', 'glass_clear', {
        color: pal.shell, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.50, side: THREE.FrontSide, depthWrite: false,
        clearcoat: 0.85, clearcoatRoughness: 0.08
    });
    const matCore = makeMat('mat_prism_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.50 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_prism_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#24222D';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6C27A';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#7CEEFF';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.36, cy);
        ctx.lineTo(cx, cy + r * 0.62);
        ctx.lineTo(cx - r * 0.36, cy);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.20,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_prism_stone) matByName.mat_prism_stone.color.set(p.stone);
        if (matByName.mat_prism_trim) matByName.mat_prism_trim.color.set(p.trim);
        if (matByName.mat_prism_metal) matByName.mat_prism_metal.color.set(p.metal);
        if (matByName.mat_prism_ring) matByName.mat_prism_ring.color.set(p.metal);
        if (matByName.mat_prism_shard) matByName.mat_prism_shard.color.set(p.shard);
        if (matByName.mat_prism_shell) matByName.mat_prism_shell.color.set(p.shell);
        if (matByName.mat_prism_core) {
            matByName.mat_prism_core.color.set(cHex);
            setDayEmissive(matByName.mat_prism_core, cHex, 0.42);
            setNightEmissive(matByName.mat_prism_core, cHex, 1.50);
        }
        if (matByName.mat_prism_rune_decal) {
            setDayEmissive(matByName.mat_prism_rune_decal, cHex, 0.22);
            setNightEmissive(matByName.mat_prism_rune_decal, cHex, 0.95);
        }
    });

    const evalCrystalR = (yLocal) => {
        const halfH = L.crystalH * 0.5;
        const u = Math.abs(yLocal) / Math.max(0.001, halfH);
        if (u <= 0.44) {
            const t = u / 0.44;
            return L.rCrystal * (1.0 - 0.14 * t);
        }
        const t = Math.min(1, (u - 0.44) / 0.56);
        return L.rCrystal * 0.86 * (1.0 - t);
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rPlinthBot, 0], [L.rPlinthBot, 0.024 * S],
        [L.rPlinthMid, 0.032 * S], [L.rPlinthMid * 0.95, 0.068 * S],
        [L.rPlinthTop, L.plinthH], [0, L.plinthH]
    ], 8), true));
    animGroup.add(markNamedPart(makeMesh('plinth_stone_base', plinthGeo, matStone)));
    plinthGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.006 * S], [L.rPlinthTop * 0.96, L.plinthH - 0.006 * S],
        [L.rPlinthTop * 1.02, L.plinthH + 0.014 * S], [L.rPlinthTop * 0.84, L.plinthH + 0.022 * S],
        [0, L.plinthH + 0.022 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('plinth_brass_collar', collarGeo, matMetal)));
    collarGeo.dispose();

    const emitterCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH + 0.014 * S], [L.rPlinthTop * 0.62, L.plinthH + 0.014 * S],
        [L.rPlinthTop * 0.72, L.cradleTopY], [L.rPlinthTop * 0.50, L.cradleTopY],
        [L.rPlinthTop * 0.40, L.plinthH + 0.020 * S], [0, L.plinthH + 0.020 * S]
    ], 14));
    animGroup.add(makeMesh('plinth_emitter_cup', emitterCupGeo, matTrim));
    emitterCupGeo.dispose();

    const emitterGlowGeo = makeLatheProfile([
        [0, L.plinthH + 0.018 * S], [L.rPlinthTop * 0.42, L.plinthH + 0.018 * S],
        [L.rPlinthTop * 0.44, L.plinthH + 0.026 * S], [0, L.plinthH + 0.028 * S]
    ], 12);
    animGroup.add(makeMesh('plinth_emitter_lens', emitterGlowGeo, matCore, false));
    emitterGlowGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rBezel, -0.008 * S], [L.rBezel * 1.06, 0.005 * S],
        [L.rBezel * 0.92, 0.010 * S], [0, 0.010 * S]
    ], 14));
    for (const [tag, zSign, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const bezel = makeMesh(`plinth_medallion_${tag}`, bezelGeo, matMetal);
        bezel.rotation.x = zSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        bezel.position.set(0, L.plinthH * 0.54, zSign * (L.rPlinthMid * 0.91));
        animGroup.add(bezel);
        mountSurfaceDecal(`plinth_rune_decal_${tag}`, bezel, matRuneDecal, [L.rBezel * 1.62, L.rBezel * 1.62], {
            face: faceName,
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }
    bezelGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`plinth_collar_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(ang) * L.rPlinthTop * 0.96, L.plinthH + 0.012 * S, Math.sin(ang) * L.rPlinthTop * 0.96);
        animGroup.add(stud);
    }
    studGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const yTip = L.crystalBotY + L.crystalH * 0.22;
        const rMid = Math.max(L.rPlinthTop * 0.88, evalCrystalR(L.crystalBotY - L.coreCenterY + L.crystalH * 0.12) + 0.022 * S);
        const rTip = evalCrystalR(yTip - L.coreCenterY) + 0.014 * S;
        const clawPts = [
            [c * L.rPlinthTop * 0.74, L.plinthH + 0.006 * S, s * L.rPlinthTop * 0.74],
            [c * (L.rPlinthTop * 0.98), L.cradleTopY + 0.006 * S, s * (L.rPlinthTop * 0.98)],
            [c * rMid, L.crystalBotY + L.crystalH * 0.11, s * rMid],
            [c * rTip, yTip, s * rTip]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.012 * S, 0.010 * S, 0.008 * S, 0.004 * S], 10, 6, { profile: 'strap' }));
        animGroup.add(markNamedPart(makeMesh(`plinth_focus_claw_${i + 1}`, clawGeo, matMetal)));
        clawGeo.dispose();
    }

    const baseShardSpecs = [
        { ang: 0.62, rOff: 0.86, h: 0.068, rad: 0.018, tiltX: 0.16, tiltZ: -0.22 },
        { ang: 2.48, rOff: 0.88, h: 0.056, rad: 0.015, tiltX: -0.18, tiltZ: 0.14 },
        { ang: 4.18, rOff: 0.84, h: 0.062, rad: 0.016, tiltX: 0.12, tiltZ: 0.20 }
    ];
    for (const [idx, sp] of baseShardSpecs.entries()) {
        const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.015 * S], [sp.rad * S, 0.006 * S], [sp.rad * 0.82 * S, sp.h * 0.66 * S], [0, sp.h * S]
        ], 5), true));
        const shMesh = makeMesh(`plinth_base_shard_${idx + 1}`, shGeo, matShard);
        shMesh.position.set(Math.cos(sp.ang) * L.rPlinthMid * sp.rOff, L.plinthH * 0.72, Math.sin(sp.ang) * L.rPlinthMid * sp.rOff);
        shMesh.rotation.set(sp.tiltX + (rand() - 0.5) * 0.08, sp.ang, sp.tiltZ + (rand() - 0.5) * 0.08);
        animGroup.add(shMesh);
        shGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
    });
    markNamedPart(corePivot);

    const halfH = L.crystalH * 0.5;
    const outerPrismGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfH],
        [L.rCrystal * 0.86, -halfH * 0.44],
        [L.rCrystal, 0],
        [L.rCrystal * 0.86, halfH * 0.44],
        [0, halfH]
    ], L.sides), true));
    const outerPrismMesh = markNamedPart(makeMesh('prism_outer_crystal', outerPrismGeo, matCrystal, false));
    outerPrismMesh.userData.allowFloat = true;
    corePivot.add(outerPrismMesh);
    outerPrismGeo.dispose();

    const innerCoreGeo = makeFaceted(makeLatheProfile([
        [0, -halfH * 0.64],
        [L.rCrystal * 0.48, -halfH * 0.24],
        [L.rCrystal * 0.56, 0],
        [L.rCrystal * 0.48, halfH * 0.24],
        [0, halfH * 0.64]
    ], L.sides), true);
    const innerCoreMesh = markNamedPart(makeMesh('prism_inner_core', innerCoreGeo, matCore, false));
    innerCoreMesh.userData.allowFloat = true;
    corePivot.add(innerCoreMesh);
    innerCoreGeo.dispose();

    const girdleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rCrystal * 0.94, -0.014 * S],
        [L.rCrystal * 1.07, -0.008 * S],
        [L.rCrystal * 1.07, 0.008 * S],
        [L.rCrystal * 0.94, 0.014 * S]
    ], L.sides), true));
    const girdleMesh = markNamedPart(makeMesh('prism_equator_girdle', girdleGeo, matMetal));
    girdleMesh.userData.allowFloat = true;
    corePivot.add(girdleMesh);
    girdleGeo.dispose();

    const capTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, halfH * 0.72],
        [evalCrystalR(halfH * 0.72) * 1.06, halfH * 0.72],
        [evalCrystalR(halfH * 0.86) * 1.08, halfH * 0.86],
        [0, halfH * 1.05]
    ], L.sides), true));
    const capTopMesh = makeMesh('prism_cap_top', capTopGeo, matMetal);
    capTopMesh.userData.allowFloat = true;
    corePivot.add(capTopMesh);
    capTopGeo.dispose();

    const capBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -halfH * 1.05],
        [evalCrystalR(-halfH * 0.86) * 1.08, -halfH * 0.86],
        [evalCrystalR(-halfH * 0.72) * 1.06, -halfH * 0.72],
        [0, -halfH * 0.72]
    ], L.sides), true));
    const capBotMesh = makeMesh('prism_cap_bottom', capBotGeo, matMetal);
    capBotMesh.userData.allowFloat = true;
    corePivot.add(capBotMesh);
    capBotGeo.dispose();

    const pipGeo = new THREE.OctahedronGeometry(0.010 * S, 0);
    for (let i = 0; i < L.sides; i++) {
        const ang = (i / L.sides) * Math.PI * 2;
        const pip = makeMesh(`prism_girdle_gem_${i + 1}`, pipGeo, matCore, false);
        pip.position.set(Math.cos(ang) * L.rCrystal * 1.07, 0, Math.sin(ang) * L.rCrystal * 1.07);
        pip.userData.allowFloat = true;
        corePivot.add(pip);
    }
    pipGeo.dispose();

    if (hasOrbitRings) {
        const buildRingPts = (radius, segs) => {
            const pts = [];
            for (let i = 0; i < segs; i++) {
                const a = (i / segs) * Math.PI * 2;
                pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
            }
            return pts;
        };

        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y' }
        });
        markNamedPart(ring1Pivot);
        const ring1Off = makeOffsetGroup(ring1Pivot, 'ring_1_offset', { rot: [0.36, 0, 0.22] });

        const ring1Geo = bakeConvexEdgeHighlight(makeTaperedTube(buildRingPts(L.rRing1, 24), 0.0085 * S, 24, 8, {
            profile: 'd_trim', closed: true, normalHint: [0, 1, 0]
        }));
        const ring1Mesh = markNamedPart(makeMesh('orbit_ring_inner', ring1Geo, matRing));
        ring1Mesh.userData.allowFloat = true;
        ring1Off.add(ring1Mesh);
        ring1Geo.dispose();

        const nodeGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5) * Math.PI;
            const nodeMesh = makeMesh(`orbit_ring_inner_node_${i + 1}`, nodeGeo, matTrim);
            nodeMesh.position.set(Math.cos(a) * L.rRing1, 0, Math.sin(a) * L.rRing1);
            nodeMesh.userData.allowFloat = true;
            ring1Off.add(nodeMesh);
        }
        nodeGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -14, spinAxis: 'y' }
        });
        markNamedPart(ring2Pivot);
        const ring2Off = makeOffsetGroup(ring2Pivot, 'ring_2_offset', { rot: [-0.40, 0.55, -0.26] });

        const ring2Geo = bakeConvexEdgeHighlight(makeTaperedTube(buildRingPts(L.rRing2, 28), 0.0065 * S, 28, 8, {
            profile: 'd_trim', closed: true, normalHint: [0, 1, 0]
        }));
        const ring2Mesh = markNamedPart(makeMesh('orbit_ring_outer', ring2Geo, matTrim));
        ring2Mesh.userData.allowFloat = true;
        ring2Off.add(ring2Mesh);
        ring2Geo.dispose();

        const orbShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.022 * S], [0.011 * S, 0], [0, 0.024 * S]
        ], 4), true));
        const orbCollarGeo = new THREE.TorusGeometry(0.012 * S, 0.003 * S, 6, 10);
        for (let i = 0; i < 3; i++) {
            const a = (i / 3) * Math.PI * 2;
            const ox = Math.cos(a) * L.rRing2;
            const oz = Math.sin(a) * L.rRing2;

            const orbMesh = markNamedPart(makeMesh(`orb_shard_${i + 1}`, orbShardGeo, matCore, false));
            orbMesh.position.set(ox, 0, oz);
            orbMesh.userData.allowFloat = true;
            ring2Off.add(orbMesh);

            const orbCollar = makeMesh(`orb_mount_${i + 1}`, orbCollarGeo, matMetal);
            orbCollar.position.set(ox, 0, oz);
            orbCollar.rotation.x = Math.PI * 0.5;
            orbCollar.userData.allowFloat = true;
            ring2Off.add(orbCollar);
        }
        orbShardGeo.dispose();
        orbCollarGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.coreCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_focus_prism_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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