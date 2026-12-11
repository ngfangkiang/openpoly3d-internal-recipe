// Asset: quad_damage_sphere | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'quad_damage_sphere',
    name: 'Purple Quad Damage Sphere',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'damage_buff_powerup'],
    sceneTags: ['powerup', 'quad_damage', 'purple', 'sphere', 'orb', 'pickup', 'arena', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sphereRadius: { type: 'number', group: 'proportion', default: 0.16, min: 0.13, max: 0.19, step: 0.01 },
        hasGyroRings: { type: 'boolean', group: 'structure', default: true },
        hasPowerFins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Quad Sphere', values: { rarity: 'epic', accentColor: '', sphereRadius: 0.16, hasGyroRings: true, hasPowerFins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Surge Orb', values: { rarity: 'rare', accentColor: '', sphereRadius: 0.13, hasGyroRings: false, hasPowerFins: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Overcharged Quad Relic', values: { rarity: 'legendary', accentColor: '', sphereRadius: 0.19, hasGyroRings: true, hasPowerFins: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Overdrive Core', values: { rarity: 'epic', accentColor: '#C84BFF', sphereRadius: 0.17, hasGyroRings: true, hasPowerFins: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crowned Amethyst Orb', values: { rarity: 'legendary', accentColor: '#FF3B9A', sphereRadius: 0.15, hasGyroRings: false, hasPowerFins: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['golden_elixir_flask', 'shield_boost_cell', 'speed_haste_orb', 'arena_jump_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sphereRadius = clamp(options.sphereRadius, 0.13, 0.19, 0.16);
    const hasGyroRings = options.hasGyroRings !== undefined ? Boolean(options.hasGyroRings) : true;
    const hasPowerFins = options.hasPowerFins !== undefined ? Boolean(options.hasPowerFins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, sphereRadius, hasGyroRings, hasPowerFins, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { core: '#7B4CFF', emblem: '#5228B8', glass: '#D8CCFF', trim: '#B8C4D0', iron: '#3A414A', stone: '#363A46' },
        epic: { core: '#9B30FF', emblem: '#681EC2', glass: '#E2C4FF', trim: '#D4A24C', iron: '#383C48', stone: '#323542' },
        legendary: { core: '#C832FF', emblem: '#8B1ED6', glass: '#F0C8FF', trim: '#E6B84C', iron: '#2F323E', stone: '#2D2A38' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);

    const rSphere = sphereRadius * S;
    const pedestalH = 0.105 * S;
    const L = strictLayout({
        S,
        rSphere,
        pedestalH,
        rBase: rSphere * 0.94,
        sphereCenterY: pedestalH + rSphere * 0.88,
        rCore: rSphere * 0.44,
        rRing1: rSphere + 0.042 * S,
        rRing2: rSphere + 0.066 * S,
        rBadge: 0.032 * S,
        hasGyroRings,
        hasPowerFins
    });

    const matStone = makeMat('mat_quad_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_quad_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
    });
    const matTrim = makeMat('mat_quad_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_quad_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14, transparent: true, opacity: 0.36,
        side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_quad_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.55,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matEmblem = makeMat('mat_quad_emblem', 'primary_surface', {
        color: pal.emblem, roughness: 0.22, metalness: 0.48, hdrMetalness: 0.78,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.16,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.16,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_quad_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#1D1430';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#C86BFF';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F6E8FF';
        ctx.font = `900 ${Math.round(w * 0.40)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('4X', cx, cy + w * 0.02, w * 0.62);
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.15,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_quad_stone) matByName.mat_quad_stone.color.set(p.stone);
        if (matByName.mat_quad_iron) matByName.mat_quad_iron.color.set(p.iron);
        if (matByName.mat_quad_trim) matByName.mat_quad_trim.color.set(p.trim);
        if (matByName.mat_quad_glass) matByName.mat_quad_glass.color.set(p.glass);
        if (matByName.mat_quad_core) {
            matByName.mat_quad_core.color.set(g);
            setDayEmissive(matByName.mat_quad_core, g, 0.55);
            setNightEmissive(matByName.mat_quad_core, g, 1.65);
        }
        if (matByName.mat_quad_emblem) {
            matByName.mat_quad_emblem.color.set(p.emblem);
            setDayEmissive(matByName.mat_quad_emblem, g, 0.16);
            setNightEmissive(matByName.mat_quad_emblem, g, 0.85);
        }
        if (matByName.mat_quad_badge_decal) {
            setDayEmissive(matByName.mat_quad_badge_decal, g, 0.22);
            setNightEmissive(matByName.mat_quad_badge_decal, g, 1.15);
        }
    });

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, 0.022 * S],
        [L.rBase * 0.90, 0.036 * S], [L.rBase * 0.86, L.pedestalH * 0.72],
        [L.rBase * 0.72, L.pedestalH], [0, L.pedestalH * 0.86]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matStone)));
    plinthGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.84, L.pedestalH * 0.34], [L.rBase * 0.95, L.pedestalH * 0.38],
        [L.rBase * 0.95, L.pedestalH * 0.58], [L.rBase * 0.84, L.pedestalH * 0.62]
    ], 16));
    animGroup.add(makeMesh('pedestal_trim_ring', trimRingGeo, matTrim));
    trimRingGeo.dispose();

    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pedestalH * 0.78], [L.rBase * 0.52, L.pedestalH * 0.82],
        [L.rBase * 0.68, L.pedestalH + 0.014 * S], [L.rBase * 0.62, L.pedestalH + 0.018 * S],
        [L.rBase * 0.44, L.pedestalH * 0.88], [0, L.pedestalH * 0.85]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('pedestal_emitter_dish', dishGeo, matIron)));
    dishGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const c = Math.cos(ang), s = Math.sin(ang);
        const clawPts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const elev = -Math.PI * 0.38 + t * (Math.PI * 0.33);
            const rShell = L.rSphere + 0.014 * S;
            const rr = k === 0 ? L.rBase * 0.74 : Math.max(L.rBase * 0.72, Math.cos(elev) * rShell);
            const yy = k === 0 ? L.pedestalH * 0.48 : L.sphereCenterY + Math.sin(elev) * rShell;
            clawPts.push([c * rr, yy, s * rr]);
        }
        const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            clawPts, [0.018 * S, 0.016 * S, 0.013 * S, 0.010 * S], 10, 8, { profile: 'strap', aspect: 1.35 }
        ));
        animGroup.add(makeMesh(`pedestal_claw_${i + 1}`, clawGeo, matIron));
        clawGeo.dispose();

        const riv = makeMesh(`pedestal_rivet_${i + 1}`, rivetGeo, matTrim);
        riv.position.set(c * L.rBase * 0.93, L.pedestalH * 0.48, s * L.rBase * 0.93);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rBadge * 1.12, -0.008 * S], [L.rBadge * 1.12, 0.004 * S],
        [L.rBadge * 0.98, 0.008 * S], [0, 0.008 * S]
    ], 16));
    badgeGeo.rotateX(Math.PI * 0.5);
    for (const [tag, sgn, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
        const plate = makeMesh(`badge_plate_${tag}`, badgeGeo, matTrim);
        plate.position.set(0, L.pedestalH * 0.48, sgn * (L.rBase * 0.92));
        animGroup.add(plate);
        mountSurfaceDecal(`badge_decal_${tag}`, plate, matBadgeDecal, [L.rBadge * 1.72, L.rBadge * 1.72], {
            face, shape: 'circle', surfaceOffset: 0.0045
        });
    }
    badgeGeo.dispose();

    const glassGeo = new THREE.SphereGeometry(L.rSphere, 24, 16);
    const glassMesh = makeMesh('sphere_outer_glass', glassGeo, matGlass, false);
    glassMesh.position.set(0, L.sphereCenterY, 0);
    animGroup.add(markNamedPart(glassMesh));
    glassGeo.dispose();

    const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSphere + 0.003 * S, -0.011 * S], [L.rSphere + 0.015 * S, -0.008 * S],
        [L.rSphere + 0.015 * S, 0.008 * S], [L.rSphere + 0.003 * S, 0.011 * S]
    ], 24));
    const eqBand = makeMesh('sphere_equator_band', eqBandGeo, matTrim);
    eqBand.position.set(0, L.sphereCenterY, 0);
    animGroup.add(markNamedPart(eqBand));
    eqBandGeo.dispose();

    const crownY = L.sphereCenterY + L.rSphere;
    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rSphere * 0.36, -0.012 * S], [L.rSphere * 0.32, 0.010 * S],
        [L.rSphere * 0.18, 0.026 * S], [0, 0.030 * S]
    ], 14));
    const crownCap = makeMesh('crown_cap_base', crownCapGeo, matIron);
    crownCap.position.set(0, crownY, 0);
    animGroup.add(markNamedPart(crownCap));
    crownCapGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
    const crownGem = makeMesh('crown_cap_gem', crownGemGeo, matCore, false);
    crownGem.position.set(0, crownY + 0.034 * S, 0);
    crownGem.scale.set(0.85, 1.35, 0.85);
    animGroup.add(crownGem);
    crownGemGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.sphereCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 1.0 }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rCore, 0)));
    corePivot.add(markNamedPart(makeMesh('core_crystal', coreGeo, matCore, false)));
    coreGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const r = i % 2 === 0 ? L.rSphere * 0.72 : L.rCore * 0.58;
        starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.022 * S, 0.006 * S, { axis: 'z', bevelSegments: 2 }));
    corePivot.add(markNamedPart(makeMesh('core_quad_emblem', emblemGeo, matEmblem, false)));
    emblemGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const shard = makeMesh(`core_plasma_shard_${i + 1}`, shardGeo, matCore, false);
        shard.position.set(Math.cos(a) * L.rSphere * 0.64, (i % 2 === 0 ? 1 : -1) * 0.028 * S, Math.sin(a) * L.rSphere * 0.64);
        shard.scale.set(0.75, 1.45, 0.75);
        shard.userData.allowFloat = true;
        corePivot.add(shard);
    }
    shardGeo.dispose();

    if (L.hasPowerFins) {
        const tipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.028 * S, 0.020 * S, 0.005 * S, 2, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const finPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const elev = 0.04 + t * (Math.PI * 0.42);
                const rFin = L.rSphere + (0.016 + Math.sin(t * Math.PI) * 0.014) * S;
                finPts.push([c * Math.cos(elev) * rFin, L.sphereCenterY + Math.sin(elev) * rFin, s * Math.cos(elev) * rFin]);
            }
            const finGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                finPts, [0.014 * S, 0.013 * S, 0.011 * S, 0.009 * S], 10, 6, { profile: 'strap', aspect: 1.4 }
            ));
            animGroup.add(makeMesh(`sphere_power_fin_${i + 1}`, finGeo, matIron));
            finGeo.dispose();

            const tip = makeMesh(`sphere_fin_node_${i + 1}`, tipGeo, matCore, false);
            const tipElev = Math.PI * 0.24;
            const rTip = L.rSphere + 0.032 * S;
            tip.position.set(c * Math.cos(tipElev) * rTip, L.sphereCenterY + Math.sin(tipElev) * rTip, s * Math.cos(tipElev) * rTip);
            animGroup.add(tip);
        }
        tipGeo.dispose();
    }

    if (L.hasGyroRings) {
        const ringConfigs = [
            { idx: 1, rad: L.rRing1, rot: [0.46, 0, 0.22], rpm: 24, mat: matTrim },
            { idx: 2, rad: L.rRing2, rot: [-0.52, 0.35, -0.26], rpm: -18, mat: matIron }
        ];
        const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.026 * S, 0.005 * S, 2, 2.3));
        const pipGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

        for (const cfg of ringConfigs) {
            const rPivot = mountPivotAtLocal(`ring_${cfg.idx}_pivot`, animGroup, [0, L.sphereCenterY, 0], {
                role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: cfg.rpm, spinAxis: 'y' }
            });
            const rOffset = makeOffsetGroup(rPivot, `ring_${cfg.idx}_offset`, { rot: cfg.rot });
            const torusGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(cfg.rad, 0.0085 * S, 10, 28));
            torusGeo.rotateX(Math.PI * 0.5);
            const ringMesh = makeMesh(`gyro_ring_${cfg.idx}`, torusGeo, cfg.mat);
            ringMesh.userData.allowFloat = true;
            rOffset.add(markNamedPart(ringMesh));
            torusGeo.dispose();

            for (let k = 0; k < 4; k++) {
                const a = (k * Math.PI) * 0.5;
                const node = makeMesh(`gyro_ring_${cfg.idx}_node_${k + 1}`, nodeGeo, matTrim);
                node.position.set(Math.cos(a) * cfg.rad, 0, Math.sin(a) * cfg.rad);
                node.rotation.y = -a;
                node.userData.allowFloat = true;
                rOffset.add(node);

                const pip = makeMesh(`gyro_ring_${cfg.idx}_pip_${k + 1}`, pipGeo, matCore, false);
                pip.position.set(Math.cos(a) * (cfg.rad + 0.011 * S), 0, Math.sin(a) * (cfg.rad + 0.011 * S));
                pip.userData.allowFloat = true;
                rOffset.add(pip);
            }
        }
        nodeGeo.dispose();
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.sphereCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_quad_sphere', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}