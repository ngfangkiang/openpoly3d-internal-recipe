// Asset: collectible_star_coin | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase | Vinyl Chibi Stylized Hero

export const meta = {
    id: 'collectible_star_coin',
    name: 'Collectible Star Coin',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_coin', 'powerup_bonus'],
    sceneTags: ['coin', 'star', 'collectible', 'pickup', 'powerup', 'gold', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'gold', options: ['gold', 'silver', 'rose_gold', 'astral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.4, step: 0.1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Gold Star Coin',
            values: { finish: 'gold', accentColor: '', coinThickness: 1.0, hasOrbitRing: true, hasCrownCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Silver Token',
            values: { finish: 'silver', accentColor: '', coinThickness: 0.7, hasOrbitRing: false, hasCrownCrest: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Trophy Medallion',
            values: { finish: 'gold', accentColor: '#FF9E2C', coinThickness: 1.4, hasOrbitRing: true, hasCrownCrest: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Astral Night Star',
            values: { finish: 'astral', accentColor: '#00E5FF', coinThickness: 1.1, hasOrbitRing: true, hasCrownCrest: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Rose Crown Emblem',
            values: { finish: 'rose_gold', accentColor: '#FF3B6B', coinThickness: 0.9, hasOrbitRing: false, hasCrownCrest: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['star_power_gem', 'bonus_magnet_pickup', 'heart_health_crystal', 'speed_boost_winged_boot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['gold', 'silver', 'rose_gold', 'astral'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinThickness = clamp(options.coinThickness, 0.7, 1.4, 1.0);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, coinThickness, hasOrbitRing, hasCrownCrest, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: finish === 'astral' ? 'legendary' : finish === 'gold' ? 'epic' : 'rare'
    });

    const PALETTES = {
        gold: { body: '#F2B830', rim: '#C98A24', enamel: '#2F4D8F', core: '#FFE066', velvet: '#8C2338' },
        silver: { body: '#C4D0DC', rim: '#7E8C9E', enamel: '#2E587A', core: '#7AE8FF', velvet: '#2C3E66' },
        rose_gold: { body: '#E89B8B', rim: '#B8695B', enamel: '#5E2B4E', core: '#FF6B9A', velvet: '#6D214F' },
        astral: { body: '#5C7AEA', rim: '#3A4E9E', enamel: '#1D2247', core: '#00E5FF', velvet: '#2E1F5E' }
    };
    const pal = PALETTES[finish] || PALETTES.gold;
    const coreHex = resolveHex(accentColor, pal.core);

    const baseLift = hasCrownCrest ? 0.048 * S : 0;
    const rCoinVal = 0.185 * S;
    const halfThickVal = 0.032 * S * coinThickness;
    const maxBodyR = hasCrownCrest ? rCoinVal + 0.072 * S : rCoinVal + 0.018 * S;

    const L = strictLayout({
        S,
        rCoin: rCoinVal,
        rEnamel: rCoinVal * 0.76,
        rBezelIn: rCoinVal * 0.77,
        rStarOut: rCoinVal * 0.68,
        rStarIn: rCoinVal * 0.31,
        rHub: rCoinVal * 0.21,
        halfT: halfThickVal,
        enamelZ: halfThickVal * 0.84,
        starDepth: 0.018 * S * Math.sqrt(coinThickness),
        hubDepth: 0.014 * S,
        baseLift,
        centerY: baseLift + rCoinVal,
        rOrbit: maxBodyR + 0.038 * S,
        rOrbitTube: 0.0075 * S,
        hasOrbitRing: hasOrbitRing ? 1 : 0,
        hasCrownCrest: hasCrownCrest ? 1 : 0
    });

    const matBody = makeMat('mat_coin_body', 'primary_surface', {
        color: pal.body, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'y'
    });
    const matRim = makeMat('mat_coin_rim', 'metal_hardware', {
        color: pal.rim, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'y'
    });
    const matOrbit = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.rim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matEnamel = makeMat('mat_coin_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.74, metalness: 0.04, microKind: 'cloth', aoAxis: 'y'
    });
    const matCore = makeMat('mat_star_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.18, hdrClearcoat: 0.85,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.26,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.26,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matVelvet = makeMat('mat_cradle_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold', aoAxis: 'y'
    });

    const matCrestDecal = makeCanvasDecal('mat_coin_crest_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        const grad = ctx2d.createRadialGradient(cx, cy, r * 0.08, cx, cy, r);
        grad.addColorStop(0, '#FFFDF2');
        grad.addColorStop(0.55, coreHex);
        grad.addColorStop(1, pal.enamel);
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = '#FFF6D6';
        ctx2d.lineWidth = w * 0.035;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFFDF5';
        ctx2d.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.56 : r * 0.20;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        size: 512,
        clipCircle: true,
        transparent: true,
        roughness: 0.22,
        metalness: 0.12,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.gold;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_coin_body) matByName.mat_coin_body.color.set(p.body);
        if (matByName.mat_coin_rim) matByName.mat_coin_rim.color.set(p.rim);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.rim);
        if (matByName.mat_coin_enamel) matByName.mat_coin_enamel.color.set(p.enamel);
        if (matByName.mat_cradle_velvet) matByName.mat_cradle_velvet.color.set(p.velvet);
        if (matByName.mat_star_core) {
            matByName.mat_star_core.color.set(g);
            setDayEmissive(matByName.mat_star_core, g, 0.26);
            setNightEmissive(matByName.mat_star_core, g, 1.35);
        }
        if (matByName.mat_coin_crest_decal) {
            setDayEmissive(matByName.mat_coin_crest_decal, g, 0.18);
            setNightEmissive(matByName.mat_coin_crest_decal, g, 0.95);
        }
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.centerY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: {
            spinRpm: roleProfile.idleMotion?.spinRpm || 18,
            spinAxis: 'y',
            bobAmpMeters: hasCrownCrest ? 0 : 0.014 * S,
            bobHz: roleProfile.idleMotion?.bobHz || 0.8
        }
    });

    const discGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -L.halfT * 0.82],
        [L.rBezelIn, -L.halfT * 0.82],
        [L.rBezelIn + 0.008 * S, -L.halfT],
        [L.rCoin - 0.012 * S, -L.halfT],
        [L.rCoin, -L.halfT * 0.68],
        [L.rCoin, L.halfT * 0.68],
        [L.rCoin - 0.012 * S, L.halfT],
        [L.rBezelIn + 0.008 * S, L.halfT],
        [L.rBezelIn, L.halfT * 0.82],
        [0, L.halfT * 0.82]
    ], 28));
    const discMesh = markNamedPart(makeMesh('coin_main_disc', discGeo, matBody));
    discMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(discMesh);
    discGeo.dispose();

    const outerBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBezelIn + 0.004 * S, -L.halfT * 1.12],
        [L.rCoin - 0.008 * S, -L.halfT * 1.12],
        [L.rCoin + 0.004 * S, -L.halfT * 0.78],
        [L.rCoin + 0.004 * S, L.halfT * 0.78],
        [L.rCoin - 0.008 * S, L.halfT * 1.12],
        [L.rBezelIn + 0.004 * S, L.halfT * 1.12],
        [L.rBezelIn - 0.002 * S, L.halfT * 0.90],
        [L.rBezelIn - 0.002 * S, -L.halfT * 0.90],
        [L.rBezelIn + 0.004 * S, -L.halfT * 1.12]
    ], 28));
    const outerBezel = markNamedPart(makeMesh('coin_outer_bezel_rim', outerBezelGeo, matRim));
    outerBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(outerBezel);
    outerBezelGeo.dispose();

    const enamelGeo = makeLatheProfile([
        [0, -0.006 * S],
        [L.rEnamel, -0.006 * S],
        [L.rEnamel, 0.005 * S],
        [L.rEnamel - 0.006 * S, 0.008 * S],
        [0, 0.008 * S]
    ], 24);
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const enamel = markNamedPart(makeMesh(`coin_recess_enamel_${tag}`, enamelGeo, matEnamel));
        enamel.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        enamel.position.z = sgn * L.enamelZ;
        corePivot.add(enamel);
    }
    enamelGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i * Math.PI) / 5 + Math.PI * 0.5;
        const rad = i % 2 === 0 ? L.rStarOut : L.rStarIn;
        starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, L.starDepth, 0.0045 * S, {
        axis: 'z',
        cornerRadius: 0.006 * S,
        cornerSegments: 2,
        bevelSegments: 2
    }));

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S],
        [L.rHub * 1.12, -0.006 * S],
        [L.rHub * 1.12, L.hubDepth * 0.62],
        [L.rHub, L.hubDepth],
        [0, L.hubDepth]
    ], 18));

    const hubDecalDiameter = L.rHub * 1.72;
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const starMesh = markNamedPart(makeMesh(`coin_star_relief_${tag}`, starGeo, matBody));
        starMesh.position.z = sgn * (L.enamelZ + L.starDepth * 0.45);
        corePivot.add(starMesh);

        const hubMesh = markNamedPart(makeMesh(`coin_star_hub_${tag}`, hubGeo, matRim));
        hubMesh.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        hubMesh.position.z = sgn * (L.enamelZ + L.starDepth * 0.72);
        corePivot.add(hubMesh);

        mountSurfaceDecal(`coin_crest_decal_${tag}`, hubMesh, matCrestDecal, [hubDecalDiameter, hubDecalDiameter], {
            face: sgn > 0 ? '+z' : '-z',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: corePivot
        });
    }
    starGeo.dispose();
    hubGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.022 * S, L.halfT * 1.65, 0.004 * S, 1, 2.3));
    for (let i = 0; i < 12; i++) {
        const ang = (i * Math.PI * 2) / 12 + Math.PI / 12;
        const lug = makeMesh(`coin_edge_milling_${i + 1}`, lugGeo, matRim);
        lug.position.set(Math.cos(ang) * (L.rCoin - 0.001 * S), Math.sin(ang) * (L.rCoin - 0.001 * S), 0);
        lug.rotation.z = ang;
        corePivot.add(lug);
    }
    lugGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, L.halfT * 2.38, 0.006 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const clasp = makeMesh(`coin_cardinal_clasp_${i + 1}`, claspGeo, matBody);
        clasp.position.set(Math.cos(ang) * (L.rCoin - 0.004 * S), Math.sin(ang) * (L.rCoin - 0.004 * S), 0);
        clasp.rotation.z = ang;
        corePivot.add(clasp);
    }
    claspGeo.dispose();

    if (hasCrownCrest) {
        const crownBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.028 * S, L.halfT * 1.72, 0.007 * S, 2, 2.3, 1.15));
        const crownBase = markNamedPart(makeMesh('coin_crown_base', crownBaseGeo, matRim));
        crownBase.position.set(0, L.rCoin + 0.008 * S, 0);
        corePivot.add(crownBase);
        crownBaseGeo.dispose();

        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.019 * S, 0], [0.015 * S, 0.028 * S], [0.006 * S, 0.048 * S], [0, 0.052 * S]
        ], 10));
        for (const [idx, sx, sy, rz, sc] of [
            ['center', 0, L.rCoin + 0.016 * S, 0, 1.0],
            ['l', 0.038 * S, L.rCoin + 0.014 * S, -0.26, 0.78],
            ['r', -0.038 * S, L.rCoin + 0.014 * S, 0.26, 0.78]
        ]) {
            const spire = makeMesh(`coin_crown_spire_${idx}`, spireGeo, matBody);
            spire.position.set(sx, sy, 0);
            spire.rotation.z = rz;
            spire.scale.setScalar(sc);
            corePivot.add(spire);
        }
        spireGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        const crownGem = markNamedPart(makeMesh('coin_crown_gem', crownGemGeo, matCore, false));
        crownGem.position.set(0, L.rCoin + 0.036 * S, L.halfT * 0.78);
        crownGem.scale.set(0.85, 1.25, 0.65);
        corePivot.add(crownGem);
        crownGemGeo.dispose();

        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.135 * S, 0], [0.138 * S, 0.018 * S], [0.118 * S, 0.034 * S],
            [0.105 * S, 0.052 * S], [0, 0.052 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('coin_plinth_base', plinthGeo, matRim)));
        plinthGeo.dispose();

        const velvetGeo = makeLatheProfile([
            [0, 0.044 * S], [0.096 * S, 0.044 * S], [0.092 * S, 0.062 * S], [0, 0.066 * S]
        ], 20);
        animGroup.add(markNamedPart(makeMesh('coin_plinth_velvet', velvetGeo, matVelvet)));
        velvetGeo.dispose();

        const cradlePts = [];
        for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const ang = -Math.PI * 0.74 + t * Math.PI * 0.48;
            cradlePts.push([Math.cos(ang) * (L.rCoin + 0.004 * S), L.centerY + Math.sin(ang) * (L.rCoin + 0.004 * S), 0]);
        }
        const cradleGeo = bakeConvexEdgeHighlight(makeTaperedTube(cradlePts, 0.018 * S, 14, 8, { profile: 'strap', aspect: 1.8, normalHint: [0, 0, 1] }));
        animGroup.add(markNamedPart(makeMesh('coin_cradle_band', cradleGeo, matBody)));
        cradleGeo.dispose();
    }

    if (hasOrbitRing) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.centerY, 0], {
            role: 'orbit_ring',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 26, spinAxis: 'y' }
        });
        const ring1Offset = makeOffsetGroup(ring1Pivot, 'ring_1_offset', [0.30, 0, -0.22]);

        const ringPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i * Math.PI * 2) / 24;
            ringPts.push([Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit]);
        }
        const ringGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rOrbitTube, 32, 8, { closed: true, profile: 'round' }));
        const ringMesh = markNamedPart(makeMesh('coin_orbit_halo', ringGeo, matOrbit, false));
        ringMesh.userData.allowFloat = true;
        ring1Offset.add(ringMesh);
        ringGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const spark = makeMesh(`coin_orbit_sparkle_${i + 1}`, sparkGeo, matCore, false);
            spark.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            spark.scale.set(0.85, 1.35, 0.85);
            spark.userData.allowFloat = true;
            ring1Offset.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(corePivot, { name: 'col_coin_main', type: 'capsule', axis: 'y', parentNode: corePivot, layer: 'pickup' });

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